import { useEffect, useRef, useState } from 'react'
import { fetchSerpEvents } from '../utils/serpApi'
import { fetchDiscoverMoviesPage } from '../utils/tmdbApi'

const emptyArray = []

async function fetchEventPage(category, page, signal) {
  if (category === 'Movies') {
    return fetchDiscoverMoviesPage(page, signal)
  }

  if (category === 'Concerts' || category === 'Comedy') {
    const events = await fetchSerpEvents(category, signal)

    return {
      events: events,
      page: 0,
      totalPages: 0,
    }
  }

  throw new Error('Unsupported event category.')
}

function getLoadError(category, loadingMore = false) {
  if (category === 'Movies') {
    return loadingMore
      ? 'Unable to load more movies. Please check your connection or API configuration.'
      : 'Unable to load movies. Please check your connection or API configuration.'
  }

  const eventType = category === 'Concerts' ? 'concerts' : 'comedy events'
  const action = loadingMore ? 'Unable to load more' : 'Unable to load'
  return `${action} ${eventType}. Please check your connection or API configuration.`
}

function getLoadingResource(category) {
  return {
    category,
    data: null,
    error: '',
    loading: true,
    currentPage: null,
    hasMore: false,
    loadingMore: false,
    moreError: '',
  }
}

function getHasMore(page, totalPages) {
  return Number.isInteger(page)
    && Number.isInteger(totalPages)
    && page < totalPages
}

function useDiscoverEvents(category) {
  const [attempt, setAttempt] = useState(0)
  const activeRequestRef = useRef(null)
  const requestVersionRef = useRef(0)
  const [resource, setResource] = useState(getLoadingResource(''))

  useEffect(() => {
    const requestVersion = requestVersionRef.current + 1
    requestVersionRef.current = requestVersion
    const page = category === 'Movies' ? 1 : 0
    const controller = new AbortController()
    const request = { category, page, version: requestVersion, controller }

    activeRequestRef.current = request

    const loadEvents = async () => {
      setResource(getLoadingResource(category))

      try {
        const result = await fetchEventPage(category, page, controller.signal)
        if (requestVersionRef.current !== requestVersion) return
        if (!Array.isArray(result.events)) throw new Error('Unexpected event data format.')

        const currentPage = Number.isInteger(result.page) ? result.page : page
        const totalPages = Number.isInteger(result.totalPages) ? result.totalPages : null

        setResource({
          category,
          data: result.events,
          error: '',
          loading: false,
          currentPage,
          hasMore: getHasMore(result.page, totalPages),
          loadingMore: false,
          moreError: '',
        })
      } catch {
        if (requestVersionRef.current !== requestVersion) return

        setResource({
          ...getLoadingResource(category),
          data: null,
          error: getLoadError(category),
          loading: false,
        })
      } finally {
        if (activeRequestRef.current === request) activeRequestRef.current = null
      }
    }

    loadEvents()

    return () => {
      if (requestVersionRef.current === requestVersion) {
        requestVersionRef.current += 1
      }
      controller.abort()

      if (activeRequestRef.current?.version === requestVersion) {
        activeRequestRef.current.controller.abort()
        activeRequestRef.current = null
      }
    }
  }, [attempt, category])

  const retry = () => {
    if (activeRequestRef.current) return

    setResource(getLoadingResource(category))
    setAttempt((currentAttempt) => currentAttempt + 1)
  }

  const isCurrentCategory = resource.category === category

  const loadMore = async () => {
    if (
      !isCurrentCategory
      || resource.loading
      || resource.loadingMore
      || !resource.hasMore
      || !Number.isInteger(resource.currentPage)
      || activeRequestRef.current?.version === requestVersionRef.current
    ) {
      return
    }

    const page = resource.currentPage + 1
    const requestVersion = requestVersionRef.current
    const controller = new AbortController()
    const request = { category, page, version: requestVersion, controller }
    activeRequestRef.current = request
    setResource((currentResource) => (
      currentResource.category === category
        ? { ...currentResource, loadingMore: true, moreError: '' }
        : currentResource
    ))

    try {
      const result = await fetchEventPage(category, page, controller.signal)
      if (requestVersionRef.current !== requestVersion) return
      if (!Array.isArray(result.events)) throw new Error('Unexpected event data format.')

      const currentPage = Number.isInteger(result.page) ? result.page : page
      const totalPages = Number.isInteger(result.totalPages) ? result.totalPages : null

      setResource((currentResource) => {
        if (
          currentResource.category !== category
          || currentResource.currentPage !== resource.currentPage
        ) {
          return currentResource
        }

        const currentEvents = currentResource.data || emptyArray
        const eventIds = new Set(
          currentEvents
            .map((event) => event.id)
            .filter((id) => id !== null && id !== undefined),
        )
        const newEvents = result.events.filter((event) => {
          if (event.id === null || event.id === undefined) return true
          if (eventIds.has(event.id)) return false

          eventIds.add(event.id)
          return true
        })

        return {
          ...currentResource,
          data: [...currentEvents, ...newEvents],
          currentPage,
          hasMore: getHasMore(result.page, totalPages),
          loadingMore: false,
          moreError: '',
        }
      })
    } catch {
      if (requestVersionRef.current !== requestVersion) return

      setResource((currentResource) => (
        currentResource.category === category
          ? {
            ...currentResource,
            loadingMore: false,
            moreError: getLoadError(category, true),
          }
          : currentResource
      ))
    } finally {
      if (activeRequestRef.current === request) activeRequestRef.current = null
    }
  }

  return {
    data: isCurrentCategory ? resource.data || emptyArray : emptyArray,
    loading: !isCurrentCategory || resource.loading,
    error: isCurrentCategory ? resource.error : '',
    loadingMore: isCurrentCategory && resource.loadingMore,
    moreError: isCurrentCategory ? resource.moreError : '',
    hasMore: isCurrentCategory && resource.hasMore,
    loadMore,
    retry,
  }
}

export default useDiscoverEvents

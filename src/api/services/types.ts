/** Standard paginated list response envelope. */
export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

/** Deletion confirmation. */
export interface DeletedResponse {
  deleted: boolean
}

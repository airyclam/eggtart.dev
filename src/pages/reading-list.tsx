import * as React from "react"
import { PageProps } from "gatsby"

import Layout from "../components/layout"
import Seo from "../components/seo"

interface HardcoverBook {
    id: number
    title: string
    slug: string
    image: {
        url: string
    } | null
}

interface UserBook {
    id: number
    rating: number | null
    last_read_date: string | null // "YYYY-MM-DD"
    book: HardcoverBook
}

interface HardcoverResponse {
    data?: {
        me: {
            id: number
            user_books: UserBook[]
        }[]
    }
    errors?: {
        message: string
    }[]
}

const API_URL = "https://hardcover-worker.lameric.workers.dev"
const MAX_BOOKS = 10
const BOOK_URL = "https://hardcover.app/books/"
const STATS_URL = "https://hardcover.app/@airyclam/stats"

// Newest read first; books without a read date go last.
// "YYYY-MM-DD" strings sort correctly as plain strings.
const byLastReadDesc = (a: UserBook, b: UserBook) => {
    if (a.last_read_date === b.last_read_date) return 0
    if (!a.last_read_date) return 1
    if (!b.last_read_date) return -1
    return b.last_read_date.localeCompare(a.last_read_date)
}

// Parse as UTC so a date-only string doesn't shift a day in western time zones
const formatReadDate = (date: string) =>
    new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        timeZone: "UTC",
    })

const ReadingListPage = ({ location }: PageProps) => {
    const [books, setBooks] = React.useState<UserBook[]>([])
    const [loading, setLoading] = React.useState(true)
    const [error, setError] = React.useState<string | null>(null)

    React.useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await fetch(API_URL, {
                    method: "POST",
                })

                if (!response.ok) {
                    throw new Error(`Request failed: ${response.status}`)
                }

                const result: HardcoverResponse = await response.json()

                if (result.errors?.length) {
                    throw new Error(result.errors[0].message)
                }

                const userBooks = result.data?.me?.[0]?.user_books ?? []

                setBooks(
                    [...userBooks].sort(byLastReadDesc).slice(0, MAX_BOOKS)
                )
            } catch (err) {
                setError(
                    err instanceof Error ? err.message : "Unable to load books."
                )
            } finally {
                setLoading(false)
            }
        }

        fetchBooks()
    }, [])

    return (
        <Layout location={location} title="Reading List">
            <section className="reading-list">
                <header className="reading-list-header">
                    <h1>Recently Read</h1>
                    <p>
                        My last {MAX_BOOKS} finished books.{" "}
                        <a href={STATS_URL} target="_blank" rel="noreferrer">
                            View my full reading list on Hardcover →
                        </a>
                    </p>
                </header>

                {loading && <p>Loading books...</p>}

                {error && (
                    <p className="reading-list-error">
                        Couldn't load your reading list: {error}
                    </p>
                )}

                {!loading && !error && (
                    <div className="book-grid">
                        {books.map(({ id, rating, last_read_date, book }) => (
                            <article className="book-card" key={id}>
                                <a
                                    className="book-link"
                                    href={`${BOOK_URL}${book.slug}`}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <div className="book-cover">
                                        {book.image?.url ? (
                                            <img
                                                src={book.image.url}
                                                alt={`Cover of ${book.title}`}
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div className="book-cover-placeholder">
                                                No cover available
                                            </div>
                                        )}
                                    </div>

                                    <div className="book-info">
                                        <div className="book-title-row">
                                            <h2>{book.title}</h2>

                                            {rating != null && (
                                                <span className="book-rating">
                                                    ★ {rating.toFixed(1)}
                                                </span>
                                            )}
                                        </div>

                                        {last_read_date && (
                                            <p className="book-read-date">
                                                Finished{" "}
                                                <time dateTime={last_read_date}>
                                                    {formatReadDate(
                                                        last_read_date
                                                    )}
                                                </time>
                                            </p>
                                        )}
                                    </div>
                                </a>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </Layout>
    )
}

export default ReadingListPage

export const Head = () => <Seo title="Reading List" />

import * as React from "react"
import { PageProps } from "gatsby"

import Layout from "../components/layout"
import Seo from "../components/seo"

interface HardcoverBook {
    id: number
    title: string
    rating: number | null
    image: {
        url: string
    } | null
}

interface UserBook {
    id: number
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

                setBooks(userBooks)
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
                    <h1>Reading List</h1>
                    {!loading && !error && <p>{books.length} books</p>}
                </header>

                {loading && <p>Loading books...</p>}

                {error && (
                    <p className="reading-list-error">
                        Couldn't load your reading list: {error}
                    </p>
                )}

                {!loading && !error && (
                    <div className="book-grid">
                        {books.map(({ id, book }) => (
                            <article className="book-card" key={id}>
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
                                    <h2>{book.title}</h2>

                                    {book.rating != null && (
                                        <p className="book-rating">
                                            ★ {book.rating.toFixed(2)}
                                        </p>
                                    )}
                                </div>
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

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

describe('<Blog />', () => {
  const blog = {
    id: '12345',
    title: 'Component testing is done with react-testing-library',
    author: 'Test Author',
    url: 'https://example.com/blog',
    likes: 5,
    user: {
      id: 'user1',
      username: 'tester',
      name: 'Test User',
    },
  }

  test('5.13: renders title and author, but not URL or likes by default', () => {
    render(<Blog blog={blog} />)

    const titleAndAuthor = screen.getByText(
      'Component testing is done with react-testing-library Test Author'
    )
    expect(titleAndAuthor).toBeDefined()

    const url = screen.queryByText('https://example.com/blog')
    expect(url).toBeNull()

    const likes = screen.queryByText('likes 5', { exact: false })
    expect(likes).toBeNull()
  })

  test('5.14: renders URL and likes when the view button is clicked', async () => {
    render(<Blog blog={blog} />)

    const user = userEvent.setup()
    const viewButton = screen.getByText('view')
    await user.click(viewButton)

    const url = screen.getByText('https://example.com/blog')
    expect(url).toBeVisible()

    const likes = screen.getByText('likes 5', { exact: false })
    expect(likes).toBeVisible()
  })

  test('5.15: clicking the like button twice calls the event handler twice', async () => {
    const mockUpdateBlog = vi.fn()

    render(<Blog blog={blog} updateBlog={mockUpdateBlog} />)

    const user = userEvent.setup()
    const viewButton = screen.getByText('view')
    await user.click(viewButton)

    const likeButton = screen.getByText('like')
    await user.click(likeButton)
    await user.click(likeButton)

    expect(mockUpdateBlog.mock.calls).toHaveLength(2)
  })
})

import { test, expect } from '@playwright/test'

test.describe('API - Posts', () => {
  test.use({ baseURL: 'https://jsonplaceholder.typicode.com' })

  test('GET: fetch a single post', async ({ request }) => {
    const response = await request.get('posts/1')

    expect(response.status()).toBe(200)

    const body = await response.json()
    expect(body.id).toBe(1)
    expect(body.userId).toBe(1)
    expect(body.title).toBeTruthy()
  })

  test('POST: create a new post', async ({ request }) => {
    const response = await request.post('posts', {
      data: {
        title: 'My first post',
        body: 'Learning Playwright API testing',
        userId: 1,
      },
    })

    expect(response.status()).toBe(201)

    const body = await response.json()
    expect(body.title).toBe('My first post')
    expect(body.id).toBeTruthy()
  })

  test('PUT: update a post', async ({ request }) => {
    const response = await request.put('posts/1', {
      data: {
        id: 1,
        title: 'Updated title',
        body: 'New text',
        userId: 1,
      },
    })

    expect(response.status()).toBe(200)

    const body = await response.json()
    expect(body.title).toBe('Updated title')
    expect(body.body).toBe('New text')
  })

  test('DELETE: delete a post', async ({ request }) => {
    const response = await request.delete('posts/1')

    expect(response.status()).toBe(200)

    const body = await response.json()
    expect(body).toEqual({})
  })

  test('GET: non-existing post returns 404', async ({ request }) => {
    const response = await request.get('posts/999')

    expect(response.status()).toBe(404)

    const body = await response.json()
    expect(body).toEqual({})
  })
})

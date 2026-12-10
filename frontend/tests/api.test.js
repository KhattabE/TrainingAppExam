import assert from 'node:assert/strict'
import { test } from 'node:test'
import { apiRequest } from '../src/services/api.js'

test('returns JSON and forwards headers and body', async (t) => {
  const options = { method: 'POST', headers: { Authorization: 'Bearer test-token' }, body: '{}' }
  t.mock.method(globalThis, 'fetch', async (path, receivedOptions) => {
    assert.equal(path, '/api/test')
    assert.equal(receivedOptions, options)
    return Response.json({ id: 1 })
  })

  assert.deepEqual(await apiRequest('/api/test', options), { id: 1 })
})

test('protected 401 expires the session even without a JSON body', async (t) => {
  let expired = false
  t.mock.method(globalThis, 'fetch', async () => new Response('', { status: 401 }))

  await assert.rejects(apiRequest('/api/users/me', {}, () => { expired = true }), { message: 'Login expired or invalid. Log in again.' })
  assert.equal(expired, true)
})

test('incorrect login credentials return the error without a session callback', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({ msg: 'Invalid email or password' }, { status: 401 }))

  await assert.rejects(apiRequest('/auth/login'), /Invalid email or password/)
})

test('403 preserves the session and returns the server error', async (t) => {
  let expired = false
  t.mock.method(globalThis, 'fetch', async () => Response.json({ msg: 'Forbidden' }, { status: 403 }))

  await assert.rejects(apiRequest('/api/test', {}, () => { expired = true }), /Forbidden/)
  assert.equal(expired, false)
})

test('duplicate registration reports the server error', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({ msg: 'Email already in use' }, { status: 409 }))

  await assert.rejects(apiRequest('/auth/register'), /Email already in use/)
})

test('handles non-JSON responses', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response('Bad gateway', { status: 502 }))

  await assert.rejects(apiRequest('/api/test'), { message: 'The server returned an invalid response. Try again.' })
})

test('network failures do not expire the session', async (t) => {
  let expired = false
  t.mock.method(globalThis, 'fetch', async () => { throw new TypeError('Failed to fetch') })

  await assert.rejects(apiRequest('/api/test', {}, () => { expired = true }), { message: 'Could not contact the server. Try again.' })
  assert.equal(expired, false)
})

test('keeps abort errors distinct from network failures', async (t) => {
  const error = new DOMException('Aborted', 'AbortError')
  t.mock.method(globalThis, 'fetch', async () => { throw error })

  await assert.rejects(apiRequest('/api/test'), (receivedError) => receivedError === error)
})

test('keeps abort errors while reading the body distinct from invalid JSON', async (t) => {
  const error = new DOMException('Aborted', 'AbortError')
  t.mock.method(globalThis, 'fetch', async () => ({ status: 200, json: async () => { throw error } }))

  await assert.rejects(apiRequest('/api/test'), (receivedError) => receivedError === error)
})

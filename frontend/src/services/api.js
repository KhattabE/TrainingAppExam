export async function apiRequest(path, options = {}, onUnauthorized) {
  let response

  try {
    response = await fetch(path, options)
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error
    }

    throw new Error('Could not contact the server. Try again.', { cause: error })
  }

  if (response.status === 401 && onUnauthorized) {
    onUnauthorized()
    throw new Error('Login expired or invalid. Log in again.')
  }

  let data

  try {
    data = await response.json()
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error
    }

    throw new Error('The server returned an invalid response. Try again.', { cause: error })
  }

  if (!response.ok) {
    let message = 'Request failed. Try again.'

    if (data && typeof data.msg === 'string' && data.msg !== '') {
      message = data.msg
    }

    throw new Error(message)
  }

  return data
}

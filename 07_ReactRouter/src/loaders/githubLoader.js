export async function githubInfoLoader() {
  const response = await fetch('https://api.github.com/users/vedantk1207')

  if (!response.ok) {
    throw new Error(`GitHub request failed with status ${response.status}`)
  }

  return response.json()
}

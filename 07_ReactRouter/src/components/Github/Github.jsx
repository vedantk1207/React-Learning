import { useLoaderData } from 'react-router-dom'

export default function Github() {
  const data = useLoaderData()

  return (
    <main className="m-4 bg-gray-600 p-4 text-center text-3xl text-white">
      <h1>{data.login}&apos;s GitHub profile</h1>
      <p className="mt-2">Followers: {data.followers}</p>
      <img
        className="mx-auto mt-4 w-72 rounded-full"
        src={data.avatar_url}
        alt={`${data.login}'s GitHub avatar`}
      />
    </main>
  )
}

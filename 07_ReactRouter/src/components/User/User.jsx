import { useParams } from 'react-router-dom'

export default function User() {
  const { userid } = useParams()

  return (
    <main className="bg-gray-600 p-4 text-3xl text-white">
      User: {userid}
    </main>
  )
}

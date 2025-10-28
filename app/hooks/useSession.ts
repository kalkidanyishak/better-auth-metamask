import { useQuery } from '@tanstack/react-query'
import { authClient } from '../auth-client'

export function useSession() {
  return useQuery({
    queryKey: ['session'],
    queryFn: async () => {
      const result = await authClient.getSession()
      if (result.error) throw result.error
      return result.data
    },
  })
}

'use client'

import { ReactNode, useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

interface ReactQueryProviderProps {
        children: ReactNode
}

const ReactQueryProvider = ({ children }: ReactQueryProviderProps) => {
        const [queryClient] = useState(() => new QueryClient())

        return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}

export default ReactQueryProvider

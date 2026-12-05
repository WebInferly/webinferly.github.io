import Layout from '@/pages/layout'
import { Home } from '@/pages/home'

const routes = [
  {
    path: '/',
    element: <Layout />,
    entry: 'src/pages/layout.jsx',
    children: [
      {
        index: true,
        element: <Home />,
      },
    ],
  },
]

export default routes

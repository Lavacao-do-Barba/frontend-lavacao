import api from './api'

// Busca todas as páginas de um endpoint paginado (CustomPagination do backend).
// A resposta paginada tem o formato: { page, page_size, total_pages, results }
export async function buscarTodos(url, params = {}) {
  let pagina = 1
  let todos = []

  while (true) {
    const res = await api.get(url, {
      params: { ...params, page: pagina, page_size: 100 },
    })

    // Endpoint sem paginação: já veio tudo
    if (Array.isArray(res.data)) return res.data

    todos = todos.concat(res.data.results)

    if (pagina >= (res.data.total_pages || 1)) break
    pagina++
  }

  return todos
}
/*!
  * js-array-crud v0.1.0 
  * Copyright 2011-2025 leonardolml (https://github.com/leonardolml/js-array-crud)
  * Licensed under MIT (https://github.com/leonardolml/js-array-crud/blob/main/LICENSE)
  */
class ItemRepository {
    getAll = async () => {
        throw new Error(`Método getAll não implementado`)
    }

    get = async () => {
        throw new Error(`Método get não implementado`)
    }

    create = async item => {
        throw new Error(`Método create não implementado`)
    }

    update = async (id, item) => {
        throw new Error(`Método update não implementado`)
    }

    delete = async id => {
        throw new Error(`Método delete não implementado`)
    }
}

// Implementação simples em array (persistência em memória)
class ArrayItemRepository extends ItemRepository {
    constructor() {
        super()
        this.items = []
        this.nextId = 1
    }

    // Simula latência de rede com Promise (poderia ser 0ms)
    simulateLatency = async result => {
        return new Promise(resolve => {
            setTimeout(() => resolve(result), Math.floor(Math.random() * (1500 - 150 + 1)) + 150)
        })
    }

    getAll = async () => {
        // Clona o array para evitar mutações externas
        const clone = this.items.map(item => ({ ...item }))
        return this.simulateLatency(clone)
    }

    get = async id => {
        const item = this.items.find(i => i.id === id)
        if (!item) {
            throw new Error(`Item não encontrado`)
        }

        return this.simulateLatency({ ...item })
    }

    create = async item => {
        const newItem = {
            id: this.nextId++,
            name: item.name,
            description: item.description
        }
        this.items.push(newItem)
        return this.simulateLatency({ ...newItem })
    }

    update = async (id, item) => {
        const index = this.items.findIndex(i => i.id === id)
        if (index === -1) {
            throw new Error(`Item não encontrado`)
        }

        this.items[index] = {
            ...this.items[index],
            name: item.name,
            description: item.description
        }

        return this.simulateLatency({ ...this.items[index] })
    }

    delete = async id => {
        const index = this.items.findIndex(i => i.id === id)
        if (index === -1) {
            throw new Error(`Item não encontrado`)
        }

        this.items.splice(index, 1)
        return this.simulateLatency(true)
    }
}

// Exemplo de como seria um repositório via API externa (esqueleto):
/*
class ApiItemRepository extends ItemRepository {
  constructor(baseUrl) {
    super()
    this.baseUrl = baseUrl
  }
 
  getAll = async () => {
    const response = await fetch(`${this.baseUrl}/items`)
    return await response.json()
  }
 
  create = async item => {
    const response = await fetch(`${this.baseUrl}/items`, {
      method: `POST`,
      headers: { `Content-Type`: `application/json` },
      body: JSON.stringify(item)
    })
    return await response.json()
  }
 
  update = async (id, item) => {
    const response = await fetch(`${this.baseUrl}/items/${id}`, {
      method: `PUT`,
      headers: { `Content-Type`: `application/json` },
      body: JSON.stringify(item)
    })
    return await response.json()
  }
 
  delete = async id => {
    await fetch(`${this.baseUrl}/items/${id}`, { method: `DELETE` })
    return true
  }
}
*/

// ==========================
// Camada de serviço (lógica de negócio)
// ==========================
class ItemService {
    constructor(repository) {
        this.repository = repository
    }

    listItems = async () => {
        return await this.repository.getAll()
    }

    getItem = async id => {
        return await this.repository.get(id)
    }

    createItem = async data => {
        if (!data.name || data.name.trim() === ``) {
            throw new Error(`O nome do item é obrigatório`)
        }
        return await this.repository.create(data)
    }

    updateItem = async (id, data) => {
        if (!data.name || data.name.trim() === ``) {
            throw new Error(`O nome do item é obrigatório`)
        }
        return await this.repository.update(id, data)
    }

    deleteItem = async id => {
        return await this.repository.delete(id)
    }
}

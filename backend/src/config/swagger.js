
const swaggerSpec = {
    openapi: "3.0.0",

    info: {
        title: "Delivery System API",
        version: "1.0.0",
        description: `
API REST para gerenciamento de um sistema de delivery.

Permite gerenciar produtos, categorias, clientes, pedidos,
itens dos pedidos, histórico e avaliações.
        `
    },

    servers: [
        {
            url: "http://localhost:8080",
            description: "Servidor local"
        },
        {
            url: "https://delivery-whatsapp.onrender.com",
            description: "Servidor de produção"
        }
    ],

    tags: [
        { name: "Products", description: "Gerenciamento de produtos" },
        { name: "Categories", description: "Gerenciamento de categorias" },
        { name: "Clients", description: "Gerenciamento de clientes" },
        { name: "Orders", description: "Gerenciamento de pedidos" },
        { name: "Order Items", description: "Itens dos pedidos" },
        { name: "Order History", description: "Histórico de pedidos" },
        { name: "Order Feedback", description: "Avaliações e feedbacks" }
    ],

    paths: {
        // =========================
        // PRODUCTS
        // =========================

        "/products": {
            get: {
                tags: ["Products"],
                summary: "Listar produtos",
                responses: {
                    200: {
                        description: "Lista de produtos",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Product" }
                                }
                            }
                        }
                    },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            post: {
                tags: ["Products"],
                summary: "Cadastrar produto",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/ProductInput" },
                            example: {
                                id_category: 1,
                                name: "Hambúrguer artesanal",
                                description: "Hambúrguer com queijo e salada",
                                price: 25.90
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Produto criado",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Product" }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            }
        },

        "/products/{id}": {
            parameters: [
                { $ref: "#/components/parameters/Id" }
            ],

            get: {
                tags: ["Products"],
                summary: "Buscar produto por ID",
                responses: {
                    200: {
                        description: "Produto encontrado",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Product" }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            put: {
                tags: ["Products"],
                summary: "Atualizar produto",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/ProductUpdate" },
                            example: {
                                name: "Hambúrguer especial",
                                description: "Hambúrguer com queijo cheddar",
                                price: 29.90
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Produto atualizado",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Product" }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            delete: {
                tags: ["Products"],
                summary: "Excluir produto",
                responses: {
                    204: { description: "Produto excluído" },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    409: {
                        description: "Produto associado a pedidos",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Message" }
                            }
                        }
                    },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            }
        },

        // =========================
        // CATEGORIES
        // =========================

        "/categories": {
            get: {
                tags: ["Categories"],
                summary: "Listar categorias",
                responses: {
                    200: {
                        description: "Lista de categorias",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/Category" }
                                }
                            }
                        }
                    },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            post: {
                tags: ["Categories"],
                summary: "Cadastrar categoria",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/CategoryInput" },
                            example: { name: "Hambúrgueres" }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Categoria criada",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Category" }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            }
        },

        "/categories/{id}": {
            parameters: [
                { $ref: "#/components/parameters/Id" }
            ],

            get: {
                tags: ["Categories"],
                summary: "Buscar categoria por ID",
                responses: {
                    200: {
                        description: "Categoria encontrada",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Category" }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            put: {
                tags: ["Categories"],
                summary: "Atualizar categoria",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/CategoryInput" },
                            example: { name: "Bebidas" }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Categoria atualizada",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Category" }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            delete: {
                tags: ["Categories"],
                summary: "Excluir categoria",
                responses: {
                    204: { description: "Categoria excluída" },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            }
        },

        // =========================
        // CLIENTS
        // =========================

        "/clients": {
            get: {
                tags: ["Clients"],
                summary: "Listar clientes ou buscar por telefone",
                parameters: [
                    {
                        name: "telephone",
                        in: "query",
                        required: false,
                        description: "Telefone do cliente para busca específica",
                        schema: { type: "string" },
                        example: "73999999999"
                    }
                ],
                responses: {
                    200: {
                        description: "Lista de clientes ou cliente encontrado",
                        content: {
                            "application/json": {
                                schema: {
                                    oneOf: [
                                        {
                                            type: "object",
                                            properties: {
                                                clients: {
                                                    type: "array",
                                                    items: { $ref: "#/components/schemas/Client" }
                                                }
                                            }
                                        },
                                        {
                                            type: "object",
                                            properties: {
                                                client: { $ref: "#/components/schemas/Client" }
                                            }
                                        }
                                    ]
                                }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            post: {
                tags: ["Clients"],
                summary: "Cadastrar cliente",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/ClientInput" },
                            example: {
                                name: "João Silva",
                                telephone: "73999999999",
                                address_line1: "Rua A, 100",
                                address_line2: "Casa azul",
                                neighborhood: "Centro"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Cliente criado",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Client" }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            }
        },

        "/clients/{id}": {
            parameters: [
                { $ref: "#/components/parameters/Id" }
            ],

            get: {
                tags: ["Clients"],
                summary: "Buscar cliente por ID",
                responses: {
                    200: {
                        description: "Cliente encontrado",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        client: { $ref: "#/components/schemas/Client" }
                                    }
                                }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            put: {
                tags: ["Clients"],
                summary: "Atualizar cliente",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/ClientInput" }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Cliente atualizado",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Client" }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            delete: {
                tags: ["Clients"],
                summary: "Excluir cliente",
                responses: {
                    204: { description: "Cliente excluído" },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            }
        },

        // =========================
        // ORDERS
        // =========================

        "/orders": {
            get: {
                tags: ["Orders"],
                summary: "Listar pedidos",
                responses: {
                    200: {
                        description: "Lista de pedidos",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        orders: {
                                            type: "array",
                                            items: { $ref: "#/components/schemas/Order" }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            post: {
                tags: ["Orders"],
                summary: "Criar pedido",
                description: "A taxa de entrega é obtida pelo servidor. O cliente informado precisa existir.",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/OrderInput" },
                            example: {
                                id_client: 1,
                                order_origin: "whatsapp_manual",
                                payment_method: "pix",
                                delivery_address: "Rua A, 100",
                                delivery_neighborhood: "Centro",
                                delivery_reference: "Próximo à praça",
                                notes: "Sem cebola"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Pedido criado",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        order: { $ref: "#/components/schemas/Order" }
                                    }
                                }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            }
        },

        "/orders/{id}": {
            parameters: [
                { $ref: "#/components/parameters/Id" }
            ],

            get: {
                tags: ["Orders"],
                summary: "Buscar pedido por ID",
                responses: {
                    200: {
                        description: "Pedido encontrado",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        order: { $ref: "#/components/schemas/Order" }
                                    }
                                }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            patch: {
                tags: ["Orders"],
                summary: "Atualizar endereço, observações e status do pedido",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/OrderUpdate" },
                            example: {
                                delivery_address: "Rua B, 200",
                                delivery_neighborhood: "São Caetano",
                                delivery_reference: "Portão preto",
                                notes: "Entregar na recepção",
                                order_status: "preparing"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Pedido atualizado",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        order: { $ref: "#/components/schemas/Order" }
                                    }
                                }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            delete: {
                tags: ["Orders"],
                summary: "Excluir pedido",
                responses: {
                    204: { description: "Pedido excluído" },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            }
        },

        // =========================
        // ORDER ITEMS
        // =========================

        "/orders/{id_order}/items": {
            parameters: [
                {
                    name: "id_order",
                    in: "path",
                    required: true,
                    description: "ID do pedido",
                    schema: { type: "integer", minimum: 1 }
                }
            ],

            get: {
                tags: ["Order Items"],
                summary: "Listar itens de um pedido",
                responses: {
                    200: {
                        description: "Itens do pedido",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: "#/components/schemas/OrderItem" }
                                }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            post: {
                tags: ["Order Items"],
                summary: "Adicionar itens ao pedido",
                description: "Recebe um array de produtos. Os valores unitários são obtidos pelo servidor.",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "array",
                                minItems: 1,
                                items: { $ref: "#/components/schemas/OrderItemInput" }
                            },
                            example: [
                                { id_product: 1, amount: 2 },
                                { id_product: 2, amount: 1 }
                            ]
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Itens adicionados e total recalculado",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        items: {
                                            type: "array",
                                            items: { $ref: "#/components/schemas/OrderItem" }
                                        },
                                        total: {
                                            type: "number",
                                            description: "Valor total atualizado do pedido"
                                        }
                                    }
                                }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            }
        },

        "/orders/{id_order}/items/{id}": {
            parameters: [
                {
                    name: "id_order",
                    in: "path",
                    required: true,
                    schema: { type: "integer", minimum: 1 }
                },
                {
                    name: "id",
                    in: "path",
                    required: true,
                    description: "ID do item",
                    schema: { type: "integer", minimum: 1 }
                }
            ],

            get: {
                tags: ["Order Items"],
                summary: "Buscar item do pedido",
                responses: {
                    200: {
                        description: "Item encontrado",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/OrderItem" }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            patch: {
                tags: ["Order Items"],
                summary: "Atualizar item do pedido",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/OrderItemInput" },
                            example: {
                                id_product: 2,
                                amount: 3
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Item atualizado e total recalculado",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        item: { $ref: "#/components/schemas/OrderItem" },
                                        total: {
                                            type: "object",
                                            description: "Pedido atualizado retornado pelo serviço"
                                        }
                                    }
                                }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            delete: {
                tags: ["Order Items"],
                summary: "Excluir item do pedido",
                responses: {
                    204: { description: "Item excluído" },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            }
        },

        // =========================
        // ORDER HISTORY
        // =========================

        "/order-history": {
            get: {
                tags: ["Order History"],
                summary: "Listar histórico de pedidos",
                responses: {
                    200: {
                        description: "Histórico ordenado por data decrescente",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        history: {
                                            type: "array",
                                            items: { $ref: "#/components/schemas/OrderHistory" }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            }
        },

        "/order-history/order/{orderId}": {
            get: {
                tags: ["Order History"],
                summary: "Consultar histórico de um pedido",
                parameters: [
                    {
                        name: "orderId",
                        in: "path",
                        required: true,
                        description: "ID numérico do pedido",
                        schema: { type: "integer", minimum: 1 }
                    }
                ],
                responses: {
                    200: {
                        description: "Histórico do pedido",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        history: {
                                            type: "array",
                                            items: { $ref: "#/components/schemas/OrderHistory" }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            }
        },

        "/order-history/{id}": {
            delete: {
                tags: ["Order History"],
                summary: "Excluir registro do histórico",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        description: "MongoDB ObjectId do registro",
                        schema: { type: "string", example: "507f1f77bcf86cd799439011" }
                    }
                ],
                responses: {
                    200: {
                        description: "Registro excluído",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Message" }
                            }
                        }
                    },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            }
        },

        // =========================
        // ORDER FEEDBACK
        // =========================

        "/order-feedback": {
            get: {
                tags: ["Order Feedback"],
                summary: "Listar feedbacks",
                responses: {
                    200: {
                        description: "Lista de feedbacks",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        feedbacks: {
                                            type: "array",
                                            items: { $ref: "#/components/schemas/OrderFeedback" }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            post: {
                tags: ["Order Feedback"],
                summary: "Cadastrar feedback",
                description: `
O pedido precisa existir.

Para type = review:
- O pedido precisa estar entregue.
- rating é obrigatório, de 1 a 5.
- reason não deve ser informado.

Para type = cancellation:
- O pedido precisa estar cancelado.
- reason é obrigatório.
- rating não deve ser informado.
                `,
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/OrderFeedbackInput" },
                            examples: {
                                review: {
                                    summary: "Avaliação de pedido entregue",
                                    value: {
                                        orderId: 1,
                                        type: "review",
                                        rating: 5,
                                        comment: "Ótimo atendimento!"
                                    }
                                },
                                cancellation: {
                                    summary: "Motivo de cancelamento",
                                    value: {
                                        orderId: 2,
                                        type: "cancellation",
                                        reason: "Demora na entrega",
                                        comment: "Não pude mais aguardar."
                                    }
                                }
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Feedback criado",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        message: { type: "string" },
                                        feedback: { $ref: "#/components/schemas/OrderFeedback" }
                                    }
                                }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            }
        },

        "/order-feedback/{id}": {
            parameters: [
                {
                    name: "id",
                    in: "path",
                    required: true,
                    description: "MongoDB ObjectId do feedback",
                    schema: { type: "string", example: "507f1f77bcf86cd799439011" }
                }
            ],

            get: {
                tags: ["Order Feedback"],
                summary: "Buscar feedback por ID",
                responses: {
                    200: {
                        description: "Feedback encontrado",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        feedback: { $ref: "#/components/schemas/OrderFeedback" }
                                    }
                                }
                            }
                        }
                    },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            patch: {
                tags: ["Order Feedback"],
                summary: "Atualizar feedback",
                description: "Os dados enviados são combinados com os dados existentes e passam novamente pelas validações do tipo de feedback.",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/OrderFeedbackUpdate" }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Feedback atualizado",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        message: { type: "string" },
                                        feedback: { $ref: "#/components/schemas/OrderFeedback" }
                                    }
                                }
                            }
                        }
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            },

            delete: {
                tags: ["Order Feedback"],
                summary: "Excluir feedback",
                responses: {
                    200: {
                        description: "Feedback excluído",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/Message" }
                            }
                        }
                    },
                    404: { $ref: "#/components/responses/NotFound" },
                    500: { $ref: "#/components/responses/InternalError" }
                }
            }
        }
    },

    components: {
        parameters: {
            Id: {
                name: "id",
                in: "path",
                required: true,
                description: "ID numérico do registro",
                schema: { type: "integer", minimum: 1 }
            }
        },

        responses: {
            BadRequest: {
                description: "Requisição inválida",
                content: {
                    "application/json": {
                        schema: { $ref: "#/components/schemas/Message" }
                    }
                }
            },
            NotFound: {
                description: "Registro não encontrado",
                content: {
                    "application/json": {
                        schema: { $ref: "#/components/schemas/Message" }
                    }
                }
            },
            InternalError: {
                description: "Erro interno do servidor",
                content: {
                    "application/json": {
                        schema: { $ref: "#/components/schemas/Message" }
                    }
                }
            }
        },

        schemas: {
            Message: {
                type: "object",
                properties: {
                    message: { type: "string" },
                    error: { type: "string" }
                }
            },

            Category: {
                type: "object",
                properties: {
                    id: { type: "integer", example: 1 },
                    name: { type: "string", example: "Hambúrgueres" }
                }
            },

            CategoryInput: {
                type: "object",
                required: ["name"],
                properties: {
                    name: {
                        type: "string",
                        maxLength: 100,
                        example: "Hambúrgueres"
                    }
                }
            },

            Product: {
                type: "object",
                properties: {
                    id: { type: "integer", example: 1 },
                    id_category: { type: "integer", example: 1 },
                    name: { type: "string", example: "Hambúrguer artesanal" },
                    description: { type: "string", nullable: true },
                    price: { type: "number", format: "float", example: 25.90 }
                }
            },

            ProductInput: {
                type: "object",
                required: ["id_category", "name", "description", "price"],
                properties: {
                    id_category: { type: "integer", minimum: 1 },
                    name: { type: "string", example: "Hambúrguer artesanal" },
                    description: { type: "string", example: "Hambúrguer com queijo" },
                    price: { type: "number", minimum: 0.01, example: 25.90 }
                }
            },

            ProductUpdate: {
                type: "object",
                required: ["name", "description", "price"],
                properties: {
                    name: { type: "string", example: "Hambúrguer especial" },
                    description: { type: "string", example: "Com cheddar" },
                    price: { type: "number", minimum: 0.01, example: 29.90 }
                }
            },

            Client: {
                type: "object",
                properties: {
                    id: { type: "integer", example: 1 },
                    name: { type: "string", example: "João Silva" },
                    telephone: { type: "string", example: "73999999999" },
                    address_line1: { type: "string", example: "Rua A, 100" },
                    address_line2: { type: "string", example: "Casa azul" },
                    neighborhood: { type: "string", example: "Centro" },
                    created_at: { type: "string", format: "date-time" }
                }
            },

            ClientInput: {
                type: "object",
                required: [
                    "name",
                    "telephone",
                    "address_line1",
                    "neighborhood"
                ],
                properties: {
                    name: { type: "string", example: "João Silva" },
                    telephone: { type: "string", example: "73999999999" },
                    address_line1: { type: "string", example: "Rua A, 100" },
                    address_line2: {
                        type: "string",
                        nullable: true,
                        example: "Casa azul"
                    },
                    neighborhood: { type: "string", example: "Centro" }
                }
            },

            Order: {
                type: "object",
                properties: {
                    id: { type: "integer", example: 1 },
                    id_client: { type: "integer", example: 1 },
                    client_name: { type: "string", example: "João Silva" },
                    client_telephone: { type: "string", example: "73999999999" },
                    order_status: {
                        type: "string",
                        enum: [
                            "new",
                            "confirmed",
                            "preparing",
                            "ready",
                            "out_for_delivery",
                            "delivered",
                            "canceled"
                        ]
                    },
                    order_origin: {
                        type: "string",
                        enum: ["whatsapp_bot", "whatsapp_manual"]
                    },
                    ordered_at: { type: "string", format: "date-time" },
                    total_value: { type: "number", example: 55.80 },
                    delivery_address: { type: "string" },
                    payment_method: {
                        type: "string",
                        enum: ["pix"],
                        nullable: true
                    },
                    payment_status: {
                        type: "string",
                        enum: ["pending", "paid", "failed", "refunded"],
                        nullable: true
                    },
                    notes: { type: "string", nullable: true },
                    delivery_neighborhood: { type: "string", nullable: true },
                    delivery_reference: { type: "string", nullable: true },
                    delivery_fee: { type: "number", nullable: true }
                }
            },

            OrderInput: {
                type: "object",
                required: ["id_client", "payment_method", "delivery_address"],
                properties: {
                    id_client: { type: "integer", minimum: 1 },
                    order_origin: {
                        type: "string",
                        enum: ["whatsapp_bot", "whatsapp_manual"],
                        default: "whatsapp_manual"
                    },
                    payment_method: {
                        type: "string",
                        enum: ["pix"]
                    },
                    delivery_address: { type: "string" },
                    notes: { type: "string", nullable: true },
                    delivery_neighborhood: { type: "string", nullable: true },
                    delivery_reference: { type: "string", nullable: true }
                }
            },

            OrderUpdate: {
                type: "object",
                required: [
                    "delivery_address",
                    "delivery_neighborhood",
                    "order_status"
                ],
                properties: {
                    delivery_address: { type: "string" },
                    delivery_neighborhood: { type: "string" },
                    delivery_reference: { type: "string", nullable: true },
                    notes: { type: "string", nullable: true },
                    order_status: {
                        type: "string",
                        enum: [
                            "new",
                            "confirmed",
                            "preparing",
                            "ready",
                            "out_for_delivery",
                            "delivered",
                            "canceled"
                        ]
                    }
                }
            },

            OrderItem: {
                type: "object",
                properties: {
                    id: { type: "integer", example: 1 },
                    id_orders: { type: "integer", example: 1 },
                    id_product: { type: "integer", example: 1 },
                    product_name: { type: "string", example: "Hambúrguer artesanal" },
                    product_description: { type: "string", nullable: true },
                    amount: { type: "integer", example: 2 },
                    unit_price: { type: "number", example: 25.90 }
                }
            },

            OrderItemInput: {
                type: "object",
                required: ["id_product", "amount"],
                properties: {
                    id_product: { type: "integer", minimum: 1 },
                    amount: { type: "integer", minimum: 1 }
                }
            },

            OrderHistory: {
                type: "object",
                properties: {
                    _id: { type: "string", example: "507f1f77bcf86cd799439011" },
                    orderId: { type: "integer", example: 1 },
                    eventType: {
                        type: "string",
                        enum: [
                            "new",
                            "confirmed",
                            "preparing",
                            "ready",
                            "out_for_delivery",
                            "delivered",
                            "canceled"
                        ]
                    },
                    description: { type: "string", example: "Order created." },
                    createdAt: { type: "string", format: "date-time" }
                }
            },

            OrderFeedback: {
                type: "object",
                properties: {
                    _id: { type: "string", example: "507f1f77bcf86cd799439011" },
                    orderId: { type: "integer", example: 1 },
                    type: {
                        type: "string",
                        enum: ["review", "cancellation"]
                    },
                    rating: {
                        type: "integer",
                        minimum: 1,
                        maximum: 5,
                        nullable: true
                    },
                    reason: { type: "string", nullable: true },
                    comment: { type: "string", nullable: true },
                    createdAt: { type: "string", format: "date-time" }
                }
            },

            OrderFeedbackInput: {
                type: "object",
                required: ["orderId", "type"],
                properties: {
                    orderId: { type: "integer", minimum: 1 },
                    type: {
                        type: "string",
                        enum: ["review", "cancellation"]
                    },
                    rating: {
                        type: "integer",
                        minimum: 1,
                        maximum: 5
                    },
                    reason: { type: "string" },
                    comment: { type: "string" }
                }
            },

            OrderFeedbackUpdate: {
                type: "object",
                properties: {
                    orderId: { type: "integer", minimum: 1 },
                    type: {
                        type: "string",
                        enum: ["review", "cancellation"]
                    },
                    rating: {
                        type: "integer",
                        minimum: 1,
                        maximum: 5
                    },
                    reason: { type: "string" },
                    comment: { type: "string" }
                }
            }
        }
    }
};

export default swaggerSpec;

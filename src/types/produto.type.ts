import { z } from 'zod'

export const ProdutoSchema = z.object({
    nome: z.string()
           .min(5, 'O Tamanho mínimo é 3')
           .max(150, 'O tamanho máximo e 150')
           .nullable(),
    valor: z.coerce.number()
            .min(1, 'Valor mínimo é R$ 1,00')

})
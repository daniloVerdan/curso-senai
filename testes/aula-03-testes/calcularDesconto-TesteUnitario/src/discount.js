export function calcularDesconto(preco, cupom) {
    if (preco <= 0) {
        throw new Error("Preço Inválido")
    }
    if (cupom === 'PROMO10') {
        return preco * 0.9
    }
    return preco
}
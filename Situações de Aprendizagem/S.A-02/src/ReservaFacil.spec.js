import { describe, it, expect } from 'vitest'
import { taxaLimpeza, faixaEtaria, valorEstacionamento, calcularTotal, podeFazerCheckin } from './ReservaFacil.js'

describe('taxaLimpeza (rn14)', () => {
    it('2 noites: 80', () => {
        expect(taxaLimpeza(2)).toBe(80)
    })
    it('3 noites: isento', () => {
        expect(taxaLimpeza(3)).toBe(0)
    })
    it('4 noites: isento', () => {
        expect(taxaLimpeza(4)).toBe(0)
    })
    it('0 noites: lança erro', () => {
        expect(() => taxaLimpeza(0)).toThrow('noites inválidas')
    })

})

describe('faixaEtaria', () => {
    it('retorna criança para idade menor ou igual a 11', () => {
        expect(faixaEtaria(9)).toBe('criança')
    })
    it('retorna adolescente para idade entre 12 e 17', () => {
        expect(faixaEtaria(15)).toBe('adolescente')
    })
    it('retorna adulto para idade maior ou igual a 18', () => {
        expect(faixaEtaria(18)).toBe('adulto')
    }) 
    it('retorna erro idade inválida', () => {
        expect(() => faixaEtaria(-1)).toThrow('idade inválida')
    })
})

describe('valorEstacionamento', () => {
    it('retorna 30 para hospede com vaga coberta', () => {
        expect(valorEstacionamento(true, true)).toBe(30)
    })
    it('retorna 0 para hospede com vaga descoberta', () => {
        expect(valorEstacionamento(true, false)).toBe(0)
    })
    it('retorna 60 para não hospede com vaga coberta', () => {
        expect(valorEstacionamento(false, true)).toBe(60)
    })
    it('retorna 40 para não hospede com vaga descoberta', () => {
        expect(valorEstacionamento(false, false)).toBe(40)
    }) 
})

describe('calcularTotal', () => {
    it('CT10 diaria 150R$ sem fidelidade', () => {
        expect(calcularTotal(150, 2)).toBe(300)
    })
    it('CT11 diaria 150R$ com desconto de 10% para fidelidade', () => {
        expect(calcularTotal(150, 2, true)).toBe(270)
    })
    it('CT12 diaria 150R$ sem fidelidade', () => {
        expect(calcularTotal(150, 10)).toBe(1350)
    })
    it('CT13 diaria 150R$ com desconto de 15% para fidelidade e mais de 7 noites', () => {
        expect(calcularTotal(150, 10, true)).toBe(1275)
    })
    it('CT14 lança erro para noites <= 0', () => {
        expect(() => calcularTotal(150, -2)).toThrow('noites deve ser positivo')
    })
})

describe('podeFazerCheckin', () => {
    it('13h: não pode', () => {
        expect(podeFazerCheckin(13)).toBe(false)
    })
    it('14h: pode', () => {
        expect(podeFazerCheckin(14)).toBe(true)
    })
    it('22h: pode', () => {
        expect(podeFazerCheckin(22)).toBe(false)
    })  
    it('23h: não pode', () => {
        expect(podeFazerCheckin(23)).toBe(false)
    })
})
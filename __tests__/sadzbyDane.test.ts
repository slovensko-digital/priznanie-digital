import { calculate } from '../src/lib/calculation'
import { withPartnerInput } from './testCases/withPartnerInput'
import { initTaxFormUserInputValues } from '../src/lib/initialValues'
import { TaxFormUserInput } from '../src/types/TaxFormUserInput'

/**
 * Tax bands and allowances for tax year 2026 (§ 11 and § 15 zákona č. 595/2003 Z. z.)
 * 10/FO/2026/IM Základné číselné údaje súvisiace s podaním daňového priznania
 */
const employment = (
  income: string,
  overrides: Partial<TaxFormUserInput> = {},
) =>
  calculate({
    ...initTaxFormUserInputValues,
    t1r10_prijmy: '0',
    priloha3_r11_socialne: '0',
    priloha3_r13_zdravotne: '0',
    employed: true,
    uhrnPrijmovOdVsetkychZamestnavatelov: income,
    uhrnPovinnehoPoistnehoNaSocialnePoistenie: '0',
    uhrnPovinnehoPoistnehoNaZdravotnePoistenie: '0',
    ...overrides,
  })

const partner = (income: string, ownIncome = '0', months = '12') =>
  employment(income, {
    r031_priezvisko_a_meno: withPartnerInput.r031_priezvisko_a_meno,
    r031_rodne_cislo: withPartnerInput.r031_rodne_cislo,
    r032_uplatnujem_na_partnera: true,
    partner_spolocna_domacnost: true,
    partner_podmienky: withPartnerInput.partner_podmienky,
    r032_partner_vlastne_prijmy: ownIncome,
    r032_partner_pocet_mesiacov: months,
  })

describe('sadzby dane a nezdaniteľné časti 2026', () => {
  test.each([
    ['0', 0],
    // limit pasma, o cent viac, o euro viac
    ['43983.32', 8356.83],
    ['43983.33', 8356.83],
    ['43984.32', 8357.08],
    ['50000', 9861],
    ['60349.21', 12448.3],
    ['60349.22', 12448.3],
    ['60350.21', 12448.6],
    ['70000', 15343.54],
    ['75010.32', 16846.63],
    ['75010.33', 16846.63],
    ['75011.32', 16846.98],
    ['100000', 25593.02],
  ])('r081 - zaklad dane %s', (income, expected) => {
    const result = employment(income)
    expect(result.r080_zaklad_dane_celkovo.toNumber()).toBe(Number(income))
    expect(result.r081.toNumber()).toBe(expected)
  })

  test.each([
    ['100000', 80000, 12000],
    ['120000', 100000, 25593.02],
  ])('r096 - prijmy zo zivnosti %s', (income, base, expected) => {
    const result = calculate({
      ...initTaxFormUserInputValues,
      prijem_zo_zivnosti: true,
      t1r10_prijmy: income,
      priloha3_r11_socialne: '0',
      priloha3_r13_zdravotne: '0',
    })
    expect(result.r094.toNumber()).toBe(base)
    expect(result.r096.toNumber()).toBe(expected)
  })

  test.each([
    ['26083.13', 5966.73],
    ['30000', 4661.11],
    ['43983.32', 0],
  ])('r073 - zaklad dane %s', (income, expected) => {
    expect(employment(income).r073.toNumber()).toBe(expected)
  })

  test.each([
    ['43983.32', '0', '12', 5455.3],
    ['50000', '0', '12', 3449.73],
    ['50000', '1000', '12', 2449.73],
    ['50000', '0', '6', 1724.88],
    ['61000', '0', '12', 0],
  ])(
    'r074 - zaklad dane %s, prijem partnera %s, mesiace %s',
    (income, ownIncome, months, expected) => {
      const result = partner(income, ownIncome, months)
      expect(result.r074_znizenie_partner.toNumber()).toBe(expected)
    },
  )

  test.each([
    ['3483.37', 0],
    ['3483.38', 566.84],
  ])('r116 - prijmy z prenajmu %s pred oslobodenim', (income, expected) => {
    const result = employment('0', {
      rent: true,
      vyskaPrijmovZPrenajmu: income,
      vydavkyZPrenajmu: '0',
    })
    expect(result.r116_dan.toNumber()).toBe(expected)
  })
})

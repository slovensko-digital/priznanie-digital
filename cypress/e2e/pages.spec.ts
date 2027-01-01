/// <reference types="cypress" />

import { withEmploymentInput } from '../../__tests__/testCases/withEmploymentInput'
import { withChildrenInput } from '../../__tests__/testCases/withChildrenInput'
import { baseInput } from '../../__tests__/testCases/baseInput'
import { generateRodneCislo } from '../../__tests__/utils/generateRodneCislo'

import { TaxFormUserInput } from '../../src/types/TaxFormUserInput'
import { Route, PostponeRoute, homeRoute } from '../../src/lib/routes'
import { withPensionInput } from '../../__tests__/testCases/withPensionInput'
import { withPartnerInput } from '../../__tests__/testCases/withPartnerInput'
import { withBonusInput } from '../../__tests__/testCases/withBonusInput'
import { UserInput } from '../../src/types/UserInput'
import {
  MAX_CHILD_AGE_BONUS,
  PARTNER_MAX_ODPOCET,
  TAX_YEAR,
  UROKY_POCET_ROKOV,
} from '../../src/lib/calculation'

function getInput<K extends keyof UserInput>(key: K, suffix = '') {
  return cy.get(`[data-test="${key}-input${suffix}"]`)
}

function typeToInput<K extends keyof TaxFormUserInput>(
  key: K,
  userInput: TaxFormUserInput,
) {
  const value = userInput[key]
  if (typeof value === 'string') {
    return getInput(key).type(value)
  }
  throw new Error(`Incorrect type of input: ${value}`)
}

const next = () => {
  return cy.contains('Pokračovať').click()
}

const getError = () => cy.get('[data-test=error]')
const getMonthCheckboxes = (childIndex: number) =>
  cy.get(`[data-test^="children[${childIndex}].m"][data-test$="-input"]`)
const assertUrl = (url: Route | PostponeRoute) => {
  cy.url().should('include', url)
}

const skipPage = () => {
  cy.get('.govuk-label').contains('Nie').click()
  next()
}

const navigateEligibleToChildrenPage = () => {
  cy.visit('/prijmy-a-vydavky')
  getInput('prijem_zo_zivnosti', '-yes').click()
  typeToInput('t1r10_prijmy', {
    ...withChildrenInput,
    t1r10_prijmy: '3876',
  })
  typeToInput('priloha3_r11_socialne', withChildrenInput)
  typeToInput('priloha3_r13_zdravotne', withChildrenInput)
  getInput('zaplatenePreddavky').type('0')

  next()

  assertUrl('/zamestnanie')
  skipPage()

  assertUrl('/dohoda')
  skipPage()

  assertUrl('/partner')
  skipPage()
}

beforeEach(() => {
  cy.setCookie('you-shall', 'not-pass') // allow direct access to pages via URL
})

/** We don't use cookies for now */
describe.skip('Cookie consent', () => {
  it('has working ui', () => {
    // display cookie consent
    cy.visit(homeRoute)
    cy.get('.govuk-main-wrapper')
    cy.get('.cc-message').should('exist')
    cy.get('.cc-message').contains('Tento web používa súbory cookie')
    cy.get('.cc-banner button').contains('OK').click()
    cy.get('.cc-message').should('not.exist')

    // do not display cookie consent on next visit
    cy.visit(homeRoute)
    cy.get('.govuk-main-wrapper')
    cy.get('.cc-message').should('not.exist')
  })
})

describe('Employment page', () => {
  it('has working ui', () => {
    cy.visit('/zamestnanie')

    // Back button should work and be the correct page
    cy.get('[data-test=back]').click()
    assertUrl('/prijmy-a-vydavky')

    //  Go back to our page
    cy.visit('/zamestnanie')

    // Shows error, when presses next without interaction
    next()
    getError().should('have.length', 1)

    // When presses yes, additional fields appears
    cy.get('[data-test=employed-input-yes]').click()

    next()
    getError().should('have.length', 5)

    // Type to input
    typeToInput('uhrnPrijmovOdVsetkychZamestnavatelov', withEmploymentInput)

    next()
    getError().should('have.length', 4)

    typeToInput(
      'uhrnPovinnehoPoistnehoNaSocialnePoistenie',
      withEmploymentInput,
    )
    typeToInput(
      'uhrnPovinnehoPoistnehoNaZdravotnePoistenie',
      withEmploymentInput,
    )
    getInput('uhrnPreddavkovNaDan').type('0')
    getInput('udajeODanovomBonuseNaDieta').type('0')

    // When presses no, the fields disappear
    cy.get('[data-test=employed-input-no]').click()

    getInput('uhrnPrijmovOdVsetkychZamestnavatelov').should('not.exist')
    getInput('uhrnPovinnehoPoistnehoNaSocialnePoistenie').should('not.exist')
    getInput('uhrnPovinnehoPoistnehoNaZdravotnePoistenie').should('not.exist')

    // When presses yes, additional fields appears
    cy.get('[data-test=employed-input-yes]').click()

    getInput('uhrnPrijmovOdVsetkychZamestnavatelov').should(
      'have.value',
      withEmploymentInput?.uhrnPrijmovOdVsetkychZamestnavatelov?.toString(),
    )
    getInput('uhrnPovinnehoPoistnehoNaSocialnePoistenie').should(
      'have.value',
      withEmploymentInput?.uhrnPovinnehoPoistnehoNaSocialnePoistenie?.toString(),
    )
    getInput('uhrnPovinnehoPoistnehoNaZdravotnePoistenie').should(
      'have.value',
      withEmploymentInput?.uhrnPovinnehoPoistnehoNaZdravotnePoistenie?.toString(),
    )

    // Should submit and next page should be parter
    next()
    assertUrl('/dohoda')
  })
  it('should erase previous answers when answer is changed to "no"', () => {
    cy.visit('/zamestnanie')

    // fill out and submit the form
    getInput('employed', '-yes').click()
    typeToInput('uhrnPrijmovOdVsetkychZamestnavatelov', withEmploymentInput)
    typeToInput(
      'uhrnPovinnehoPoistnehoNaSocialnePoistenie',
      withEmploymentInput,
    )
    typeToInput(
      'uhrnPovinnehoPoistnehoNaZdravotnePoistenie',
      withEmploymentInput,
    )
    getInput('uhrnPreddavkovNaDan').type('10')
    getInput('udajeODanovomBonuseNaDieta').type('20')
    next()

    // go back
    assertUrl('/dohoda')
    cy.get('[data-test=back]').click()
    assertUrl('/zamestnanie')

    // form should preserve values when navigated back to it
    getInput('uhrnPrijmovOdVsetkychZamestnavatelov').should(
      'have.value',
      withEmploymentInput?.uhrnPrijmovOdVsetkychZamestnavatelov?.toString(),
    )
    getInput('uhrnPovinnehoPoistnehoNaSocialnePoistenie').should(
      'have.value',
      withEmploymentInput?.uhrnPovinnehoPoistnehoNaSocialnePoistenie?.toString(),
    )
    getInput('uhrnPovinnehoPoistnehoNaZdravotnePoistenie').should(
      'have.value',
      withEmploymentInput?.uhrnPovinnehoPoistnehoNaZdravotnePoistenie?.toString(),
    )
    getInput('uhrnPreddavkovNaDan').should('have.value', '10')
    getInput('udajeODanovomBonuseNaDieta').should('have.value', '20')

    // form should hide
    getInput('employed', '-no').click()
    getInput('uhrnPrijmovOdVsetkychZamestnavatelov').should('not.exist')
    getInput('uhrnPovinnehoPoistnehoNaSocialnePoistenie').should('not.exist')
    getInput('uhrnPovinnehoPoistnehoNaZdravotnePoistenie').should('not.exist')
    getInput('uhrnPreddavkovNaDan').should('not.exist')
    getInput('udajeODanovomBonuseNaDieta').should('not.exist')

    // form should display and preserve values until it is submitted
    getInput('employed', '-yes').click()
    getInput('uhrnPrijmovOdVsetkychZamestnavatelov').should(
      'have.value',
      withEmploymentInput?.uhrnPrijmovOdVsetkychZamestnavatelov?.toString(),
    )
    getInput('uhrnPovinnehoPoistnehoNaSocialnePoistenie').should(
      'have.value',
      withEmploymentInput?.uhrnPovinnehoPoistnehoNaSocialnePoistenie?.toString(),
    )
    getInput('uhrnPovinnehoPoistnehoNaZdravotnePoistenie').should(
      'have.value',
      withEmploymentInput?.uhrnPovinnehoPoistnehoNaZdravotnePoistenie?.toString(),
    )
    getInput('uhrnPreddavkovNaDan').should('have.value', '10')
    getInput('udajeODanovomBonuseNaDieta').should('have.value', '20')

    // submit form
    getInput('employed', '-no').click()
    next()

    // go back
    assertUrl('/dohoda')
    cy.get('[data-test=back]').click()
    assertUrl('/zamestnanie')

    // form should no preserve answers because it was submitted with additional fields hidden
    getInput('employed', '-yes').click()
    getInput('uhrnPrijmovOdVsetkychZamestnavatelov').should('have.value', '')
    getInput('uhrnPovinnehoPoistnehoNaSocialnePoistenie').should(
      'have.value',
      '',
    )
    getInput('uhrnPovinnehoPoistnehoNaZdravotnePoistenie').should(
      'have.value',
      '',
    )
    getInput('uhrnPreddavkovNaDan').should('have.value', '')
    getInput('udajeODanovomBonuseNaDieta').should('have.value', '')
  })
})
describe('Partner page', () => {
  it('has working ui', () => {
    cy.visit('/partner')

    // Back button should work and be the correct page
    cy.get('[data-test=back]').click()
    assertUrl('/dohoda')

    //  Go back to our page
    cy.visit('/partner')

    // Shows error, when presses next without interaction
    next()
    getError().should('have.length', 1)

    // When presses no, can continue to next page
    cy.get('[data-test=r032_uplatnujem_na_partnera-input-no]').click()
    next()
    assertUrl('/deti')
  })

  it('determines eligibility', () => {
    cy.visit('/partner')

    // When presses yes, additional fields appears
    cy.get('[data-test=r032_uplatnujem_na_partnera-input-yes]').click()
    next()

    getInput('partner_spolocna_domacnost', '-yes').should('exist')

    // Should show error if not filled in
    next()
    getError().should('have.length', 1)

    // Click radio, continue to see ineligible message
    cy.get('[data-test=partner_spolocna_domacnost-input-no]').click()
    next()
    cy.get('[data-test=ineligible-message]').should('exist')

    // Go back and change answer, continue to see more fields
    cy.get('button').contains('Späť').click()
    cy.get('[data-test=partner_spolocna_domacnost-input-yes]').click()
    next()
    cy.get('[data-test=ineligible-message]').should('not.exist')

    cy.get('[data-test="partner_podmienky.1-input"]').should('exist')

    // Continue to see ineligible message
    next()
    cy.get('[data-test=ineligible-message]').should('exist')

    // Go back and change answer, continue to see more fields
    cy.get('button').contains('Späť').click()
    cy.get('[data-test="partner_podmienky.1-input"]').click()
    next()

    getInput('r032_partner_vlastne_prijmy').should('exist')

    // Should show error if field is empty
    next()
    getError().should('have.length', 1)

    // Fill out input with incorrect value (too high), continue to see ineligible message
    typeToInput('r032_partner_vlastne_prijmy', {
      ...withPartnerInput,
      r032_partner_vlastne_prijmy: PARTNER_MAX_ODPOCET.plus(1).toString(),
    })
    next()
    cy.get('[data-test=ineligible-message]').should('exist')

    // Go back and change answer, continue to see more fields
    cy.get('button').contains('Späť').click()
    cy.get('[data-test=r032_partner_vlastne_prijmy-input]').clear()
    typeToInput('r032_partner_vlastne_prijmy', withPartnerInput)
    next()
    cy.get('[data-test=ineligible-message]').should('not.exist')

    getInput('r031_priezvisko_a_meno').should('exist')
    getInput('r031_rodne_cislo').should('exist')
    getInput('r032_partner_pocet_mesiacov').should('exist')

    // Continue to see error
    next()
    getError().should('have.length', 3)

    // Fill out the form and continue to next page
    typeToInput('r031_priezvisko_a_meno', withPartnerInput)
    typeToInput('r031_rodne_cislo', withPartnerInput)
    typeToInput('r032_partner_pocet_mesiacov', withPartnerInput)
    next()
    assertUrl('/deti')
  })

  it('allows toggling condition checkboxes', () => {
    cy.visit('/partner')

    cy.get('[data-test=r032_uplatnujem_na_partnera-input-yes]').click()
    next()

    cy.get('[data-test=partner_spolocna_domacnost-input-yes]').click()
    next()

    // All condition checkboxes should be togglable
    for (let i = 1; i <= 5; i++) {
      const selector = `[data-test="partner_podmienky.${i}-input"]`

      // Check
      cy.get(selector).click()
      cy.get(selector).should('be.checked')

      // Uncheck
      cy.get(selector).click()
      cy.get(selector).should('not.be.checked')

      // Re-check after unchecking
      cy.get(selector).click()
      cy.get(selector).should('be.checked')

      // Uncheck again to reset for next iteration
      cy.get(selector).click()
      cy.get(selector).should('not.be.checked')
    }

    // Check one and proceed
    cy.get('[data-test="partner_podmienky.1-input"]').click()
    cy.get('[data-test="partner_podmienky.1-input"]').should('be.checked')

    // Should be able to proceed with checkbox checked
    next()
    getInput('r032_partner_vlastne_prijmy').should('exist')
  })
})

describe('osobne-udaje page', () => {
  it('Back and next', () => {
    cy.visit('/osobne-udaje')

    // Back button should work and be the correct page
    cy.get('[data-test=back]').click()
    assertUrl('/dve-percenta')

    //  Go back to our page
    cy.visit('/osobne-udaje')

    // Shows error, when presses next without interaction
    next()
    getError()
  })
  it('with autoform', () => {
    cy.visit('/osobne-udaje')

    /** With autoform */
    typeToInput('r001_dic', baseInput)
    typeToInput('r003_nace', baseInput)
    getInput('meno_priezvisko').type('Ingrid Nosková')

    cy.contains('PhDr. Ingrid Nosková').click() // use a name that needs to be parsed

    getInput('meno_priezvisko').should('contain.value', 'Ingrid Nosková')
    getInput('r006_titul').should('contain.value', 'PhDr.')
    getInput('r006_titul_za').should('contain.value', 'PhD.')
    getInput('r004_priezvisko').should('contain.value', 'Nosková')
    getInput('r005_meno').should('contain.value', 'Ingrid')
    getInput('r007_ulica').should('contain.value', 'Podkonice')
    getInput('r008_cislo').should('contain.value', '311')
    getInput('r009_psc').should('contain.value', '976 13')
    getInput('r010_obec').should('contain.value', 'Podkonice')
    getInput('r011_stat').should('contain.value', 'Slovenská republika')

    next()
  })
  it('with NACE', () => {
    cy.visit('/osobne-udaje')

    /** With autoform */
    getInput('r003_nace').type('ryža')

    cy.contains('01120').click({ force: true })

    getInput('r003_nace').should('have.value', '01120 - Pestovanie ryže')
  })

  it('Manual entry', () => {
    cy.visit('/osobne-udaje')

    typeToInput('r001_dic', baseInput)
    typeToInput('r003_nace', baseInput)
    typeToInput('r005_meno', baseInput)
    typeToInput('r004_priezvisko', baseInput)
    typeToInput('r007_ulica', baseInput)
    typeToInput('r008_cislo', baseInput)
    typeToInput('r009_psc', baseInput)
    getInput('r010_obec').clear() // clear value from PSC autocomplete via Posta API
    typeToInput('r010_obec', baseInput)
    typeToInput('r011_stat', baseInput)

    next()
  })
})

describe('Children page', () => {
  const bornInSeptember = generateRodneCislo({
    turnsAge: 0,
    turnsAgeInMonth: 9,
    gender: 'MALE',
  }).pure
  const bonusEndsInSeptember = generateRodneCislo({
    turnsAge: MAX_CHILD_AGE_BONUS,
    turnsAgeInMonth: 9,
    gender: 'MALE',
  }).withDelimeter

  it('has working validation', () => {
    navigateEligibleToChildrenPage()
    assertUrl('/deti')

    next()
    getError()

    // When presses yes, additional fields appears
    getInput('hasChildren', '-yes').click()

    // Try to add 2nd child
    next()

    // Show errors when trying to add 2nd child
    getError().should('have.length', 2)

    // Enter child data
    cy.get('[data-test="children[0].priezviskoMeno-input"]').type(
      withChildrenInput.children?.[0]?.priezviskoMeno ?? '',
    )
    cy.get('[data-test="children[0].rodneCislo-input"]').type(
      withChildrenInput.children?.[0]?.rodneCislo ?? '',
    )

    next()
    getInput('partner_bonus_na_deti_chce_uplatnit', '-no').click()

    next()
    assertUrl('/dochodok')
  })
  it('has working ui for adding children', () => {
    cy.visit('/prijmy-a-vydavky')
    getInput('prijem_zo_zivnosti', '-yes').click()
    typeToInput('t1r10_prijmy', { ...withChildrenInput, t1r10_prijmy: '3876' })
    typeToInput('priloha3_r11_socialne', withChildrenInput)
    typeToInput('priloha3_r13_zdravotne', withChildrenInput)
    getInput('zaplatenePreddavky').type('0')

    next()

    assertUrl('/zamestnanie')
    getInput('employed', '-yes').click()
    typeToInput('uhrnPrijmovOdVsetkychZamestnavatelov', {
      ...withChildrenInput,
      uhrnPrijmovOdVsetkychZamestnavatelov: '3876',
    }) // eligible via employment income
    typeToInput('uhrnPovinnehoPoistnehoNaSocialnePoistenie', {
      ...withChildrenInput,
      uhrnPovinnehoPoistnehoNaSocialnePoistenie: '600',
    })
    typeToInput('uhrnPovinnehoPoistnehoNaZdravotnePoistenie', {
      ...withChildrenInput,
      uhrnPovinnehoPoistnehoNaZdravotnePoistenie: '400',
    })
    typeToInput('uhrnPreddavkovNaDan', {
      ...withChildrenInput,
      uhrnPreddavkovNaDan: '0',
    }) // eligible via employment income
    typeToInput('udajeODanovomBonuseNaDieta', {
      ...withChildrenInput,
      udajeODanovomBonuseNaDieta: '0',
    })
    next()

    assertUrl('/dohoda')
    skipPage()

    assertUrl('/partner')
    skipPage()

    assertUrl('/deti')

    // When presses yes, additional fields appears
    getInput('hasChildren', '-yes').click()

    // Try to add 2nd child
    cy.get('[data-test="add-child"]').click()

    // Show errors when trying to add 2nd child
    getError().should('have.length', 2)

    // Enter 1st child data
    cy.get('[data-test="children[0].priezviskoMeno-input"]').type(
      withChildrenInput.children?.[0]?.priezviskoMeno ?? '',
    )
    cy.get('[data-test="children[0].rodneCislo-input"]').type(
      withChildrenInput.children?.[0]?.rodneCislo ?? '',
    )

    // Add 2nd child
    cy.get('[data-test="add-child"]').click()

    next()

    // Show errors for 2nd child
    getError().should('have.length', 2)

    // Enter 2nd child data
    cy.get('[data-test="children[1].priezviskoMeno-input"]').type(
      withChildrenInput.children?.[1]?.priezviskoMeno ?? '',
    )
    cy.get('[data-test="children[1].rodneCislo-input"]').type(
      withChildrenInput.children?.[1]?.rodneCislo ?? '',
    )

    // Add 3rd child
    cy.get('[data-test="add-child"]').click()

    next()

    // Show errors for 3rd child
    getError().should('have.length', 2)

    // Remove 2rd child
    cy.get('[data-test="remove-child-2"]').click()

    next()
    getInput('partner_bonus_na_deti_chce_uplatnit', '-no').click()
    next()
    assertUrl('/dochodok')
  })
  it('has working validation for child form months', () => {
    navigateEligibleToChildrenPage()
    assertUrl('/deti')

    // When presses yes, additional fields appears
    getInput('hasChildren', '-yes').click()

    cy.get('[data-test="children[0].rodneCislo-input"]').type('2107120015')
    cy.get(`[data-test="children[0]-bonus-interval-input-partyear"]`).click()

    // Leave all months unchecked
    next()

    // Should have error for no month selected next to the month checkboxes
    getError().should('have.length', 2)
    cy.get('[id="children[0].noMonthSelected"]').should(
      'contain',
      'Vyberte aspoň jeden mesiac, v ktorom si uplatňujete daňový bonus',
    )
    cy.get('.govuk-error-summary').should(
      'contain',
      'Vyberte aspoň jeden mesiac, v ktorom si uplatňujete daňový bonus',
    )

    // Select a month
    cy.get('[data-test="children[0].m11-input"]').click()

    // Try to continue
    next()

    // Should not have error for no month selected, only for missing name
    cy.get('[id="children[0].noMonthSelected"]').should('not.exist')
    cy.get('.govuk-error-summary').should(
      'not.contain',
      'Vyberte aspoň jeden mesiac, v ktorom si uplatňujete daňový bonus',
    )
    getError().should('have.length', 1)
  })

  it('has working validation for partner months', () => {
    navigateEligibleToChildrenPage()
    assertUrl('/deti')

    getInput('hasChildren', '-yes').click()
    cy.get('[data-test="children[0].priezviskoMeno-input"]').type('John Doe')
    cy.get('[data-test="children[0].rodneCislo-input"]').type('2107120015')
    next()

    getInput('partner_bonus_na_deti_chce_uplatnit', '-yes').click()
    getInput('partner_bonus_na_deti', '-yes').click()

    // Leave all partner months unchecked
    next()

    // Should have error for no month selected next to the month checkboxes
    cy.get('[id="partner_bonus_na_deti_mesiace"]').should(
      'contain',
      'Vyberte mesiace v ktorych si partner uplatňuje daňový bonus',
    )

    // Select a month
    cy.get('[data-test="partner_bonus_na_deti_m01-input"]').click()
    next()

    cy.get('[id="partner_bonus_na_deti_mesiace"]').should('not.exist')
  })

  it('has working validation for too old kid', () => {
    navigateEligibleToChildrenPage()
    assertUrl('/deti')

    // When presses yes, additional fields appears
    getInput('hasChildren', '-yes').click()

    cy.get('[data-test="children[0].priezviskoMeno-input"]').type('John Doe')

    cy.get('[data-test="children[0].rodneCislo-input"]').type('9105010013')
    next()
    getError().contains(
      `Dieťa malo v roku ${TAX_YEAR} viac ako ${MAX_CHILD_AGE_BONUS} rokov.`,
    )
  })

  it('has working range limit for kid born in tax year', () => {
    navigateEligibleToChildrenPage()
    assertUrl('/deti')

    // When presses yes, additional fields appears
    getInput('hasChildren', '-yes').click()

    cy.get('[data-test="children[0].priezviskoMeno-input"]').type('John Doe')

    cy.get('[data-test="children[0].rodneCislo-input"]').type(bornInSeptember)
    cy.contains(
      'Daňový bonus si môžete uplatniť v mesiacoch September až December',
    )
    getMonthCheckboxes(0).filter(':enabled').should('have.length', 4)
    getMonthCheckboxes(0).filter(':disabled').should('have.length', 8)
  })

  it('has working range limit for kid bonus ending in tax year', () => {
    navigateEligibleToChildrenPage()
    assertUrl('/deti')

    // When presses yes, additional fields appears
    getInput('hasChildren', '-yes').click()

    cy.get('[data-test="children[0].priezviskoMeno-input"]').type('John Doe')

    cy.get('[data-test="children[0].rodneCislo-input"]').type(
      bonusEndsInSeptember,
    )
    cy.contains(
      'Daňový bonus si môžete uplatniť v mesiacoch Január až September',
    )
    getMonthCheckboxes(0).filter(':enabled').should('have.length', 9)
    getMonthCheckboxes(0).filter(':disabled').should('have.length', 3)
  })

  it('resets selected months when rodne cislo changes', () => {
    navigateEligibleToChildrenPage()
    assertUrl('/deti')

    getInput('hasChildren', '-yes').click()

    // Kid born in September of tax year
    cy.get('[data-test="children[0].rodneCislo-input"]').type(bornInSeptember)
    cy.get('[data-test="children[0].m10-input"]').click()
    cy.get('[data-test="children[0].m10-input"]').should('be.checked')

    // Change to kid eligible for the whole year
    cy.get('[data-test="children[0].rodneCislo-input"]')
      .clear()
      .type('2107120015')
    cy.get(`[data-test="children[0]-bonus-interval-input-partyear"]`).click()

    getMonthCheckboxes(0).filter(':checked').should('have.length', 0)
  })

  it('keeps selected months when returning to the page', () => {
    navigateEligibleToChildrenPage()
    assertUrl('/deti')

    getInput('hasChildren', '-yes').click()

    // Kid with bonus ending in September of tax year
    cy.get('[data-test="children[0].priezviskoMeno-input"]').type('John Doe')
    cy.get('[data-test="children[0].rodneCislo-input"]').type(
      bonusEndsInSeptember,
    )
    cy.get('[data-test="children[0].m02-input"]').click()
    cy.get('[data-test="children[0].m03-input"]').click()

    next()
    getInput('partner_bonus_na_deti_chce_uplatnit', '-no').click()
    next()
    assertUrl('/dochodok')

    cy.get('[data-test=back]').click()
    assertUrl('/deti')

    getMonthCheckboxes(0).filter(':checked').should('have.length', 2)
    cy.get('[data-test="children[0].m02-input"]').should('be.checked')
    cy.get('[data-test="children[0].m03-input"]').should('be.checked')
  })

  it('keeps part year selection for kid eligible for the whole year when returning to the page', () => {
    navigateEligibleToChildrenPage()
    assertUrl('/deti')

    getInput('hasChildren', '-yes').click()

    // Kid eligible for the whole year
    cy.get('[data-test="children[0].priezviskoMeno-input"]').type('John Doe')
    cy.get('[data-test="children[0].rodneCislo-input"]').type('2107120015')
    cy.get(`[data-test="children[0]-bonus-interval-input-partyear"]`).click()
    cy.get('[data-test="children[0].m02-input"]').click()
    cy.get('[data-test="children[0].m03-input"]').click()

    next()
    getInput('partner_bonus_na_deti_chce_uplatnit', '-no').click()
    next()
    assertUrl('/dochodok')

    cy.get('[data-test=back]').click()
    assertUrl('/deti')

    cy.get(`[data-test="children[0]-bonus-interval-input-partyear"]`).should(
      'be.checked',
    )
    getMonthCheckboxes(0).filter(':checked').should('have.length', 2)
    cy.get('[data-test="children[0].m02-input"]').should('be.checked')
    cy.get('[data-test="children[0].m03-input"]').should('be.checked')
  })
})

describe('Pension page', () => {
  it('has working ui', () => {
    cy.visit('/dochodok')

    // Back button should work and be the correct page
    cy.get('[data-test=back]').click()
    assertUrl('/deti')

    //  Go back to our page
    cy.visit('/dochodok')

    // Shows error, when presses next without interaction
    next()
    getError().should('have.length', 1)

    // When presses no, continues to next page
    cy.get('[data-test=platil_prispevky_na_dochodok-input-no]').click()
    next()
    assertUrl('/prenajom')

    //  Go back to our page
    cy.visit('/dochodok')

    // When presses yes, additional fields appear
    cy.get('[data-test=platil_prispevky_na_dochodok-input-yes]').click()

    // All aditional fields should be required
    next()
    getError().should('have.length', 1)

    typeToInput('zaplatene_prispevky_na_dochodok', withPensionInput)

    next()
    assertUrl('/prenajom')
  })
})

describe('Uroky page', () => {
  it('has working ui', () => {
    cy.visit('/uroky')

    // Back button should work and be the correct page
    cy.get('[data-test=back]').click()
    assertUrl('/prenajom')

    //  Go back to our page
    cy.visit('/uroky')

    // Shows error, when presses next without interaction
    next()
    getError().should('have.length', 1)

    // When presses no, can continue to next page
    cy.get('[data-test=r035_uplatnuje_uroky-input-no]').click()
    next()
    assertUrl('/dve-percenta')
  })

  it('determines eligibility', () => {
    cy.visit('/uroky')

    // When presses yes, additional fields appears
    cy.get('[data-test=r035_uplatnuje_uroky-input-yes]').click()
    next()

    getInput('uroky_dalsi_uver_uplatnuje', '-yes').should('exist')

    // Should show error if not filled in
    next()
    getError().should('have.length', 1)

    // Click radio, continue to see ineligible message
    cy.get('[data-test=uroky_dalsi_uver_uplatnuje-input-yes]').click()
    next()
    cy.get('[data-test=ineligible-message]').should('exist')
    next()
    assertUrl('/dve-percenta')
    cy.get('[data-test=back]').click()

    // Go back and change answer, continue to see more fields
    cy.get('button').contains('Späť').click()
    cy.get('[data-test=uroky_dalsi_uver_uplatnuje-input-no]').click()
    next()
    cy.get('[data-test=ineligible-message]').should('not.exist')

    cy.get('[data-test="uroky_zmluva_rok_uzatvorenia-input"]').should('exist')
    cy.get('[data-test="uroky_zmluva_mesiac_uzatvorenia-input"]').should(
      'exist',
    )
    cy.get('[data-test="uroky_zmluva_den_uzatvorenia-input"]').should('exist')

    cy.get('[data-test="uroky_zaciatok_urocenia_den-input"]').should('exist')
    cy.get('[data-test="uroky_zaciatok_urocenia_mesiac-input"]').should('exist')
    cy.get('[data-test="uroky_zaciatok_urocenia_rok-input"]').should('exist')

    next()
    getError().should('have.length', 6)

    getInput('uroky_zmluva_rok_uzatvorenia').type(
      (TAX_YEAR - UROKY_POCET_ROKOV - 1).toString(),
    )
    getInput('uroky_zmluva_mesiac_uzatvorenia').type('1')
    getInput('uroky_zmluva_den_uzatvorenia').type('1')

    getInput('uroky_zaciatok_urocenia_den').type('1')
    getInput('uroky_zaciatok_urocenia_mesiac').type('2')
    getInput('uroky_zaciatok_urocenia_rok').type((TAX_YEAR - 2).toString())

    next()
    cy.get('[data-test=ineligible-message]').should('exist')

    next()
    assertUrl('/dve-percenta')
    cy.get('[data-test=back]').click()

    cy.get('button').contains('Späť').click()

    getInput('uroky_zmluva_rok_uzatvorenia')
      .clear()
      .type((TAX_YEAR - UROKY_POCET_ROKOV).toString())

    next()

    next()
    getError().should('have.length', 1)

    cy.get('[data-test=uroky_dalsi_dlznik-input-yes]').click()

    cy.get('[data-test="uroky_pocet_dlznikov-input"]').should('exist')

    getInput('uroky_pocet_dlznikov').type('2')

    next()

    next()

    getError().should('have.length', 1)

    cy.get('[data-test=uroky_splnam_vek_kriteria-input-no]').click()

    next()
    cy.get('[data-test=ineligible-message]').should('exist')
    next()
    assertUrl('/dve-percenta')
    cy.get('[data-test=back]').click()
    cy.get('button').contains('Späť').click()

    cy.get('[data-test=uroky_splnam_vek_kriteria-input-yes]').click()

    next()

    next()
    getError().should('have.length', 1)
    cy.get('[data-test=uroky_splnam_prijem-input-no]').click()
    next()
    cy.get('[data-test=ineligible-message]').should('exist')
    next()
    assertUrl('/dve-percenta')
    cy.get('[data-test=back]').click()
    cy.get('button').contains('Späť').click()
    cy.get('[data-test=uroky_splnam_prijem-input-yes]').click()
    next()

    next()
    getError().should('have.length', 1)

    getInput('r035_zaplatene_uroky').type('a')

    next()
    getError().should('have.length', 1)

    getInput('r035_zaplatene_uroky').clear().type('123.41')

    next()
    assertUrl('/dve-percenta')
  })
})

describe('Feedback', () => {
  it('has working ui', () => {
    cy.visit(homeRoute)
    cy.get('[data-test=feedback]').click()
    cy.get('[data-test=submit]').click()
    getError().should('have.length', 2)

    getInput('email').type('foo')
    cy.get('[data-test=submit]').click()
    getError().should('have.length', 3)

    getInput('whatWereYouDoing').type('Cypress tests')
    getInput('whatWentWrong').type('Testing the spam')
    cy.get('[data-test=submit]').click()
    getError().should('have.length', 1)
    getError().contains('email')
  })
})

describe('Results page', () => {
  it('has working navigation', () => {
    cy.visit('/vysledky')

    // Back button should work and be the correct page
    cy.get('[data-test=back]').click()
    assertUrl('/suhrn')

    //  Go back to our page
    cy.visit('/vysledky')

    next()
    assertUrl('/pokracovat')
  })
  it('has working ui', () => {
    cy.visit('/vysledky')

    cy.get('h1').contains('Výpočet dane za rok')
  })
})

describe('IBAN page', () => {
  it('has working ui for ineligible applicants', () => {
    cy.visit('/iban')
    cy.get('[data-test=ineligible-message]').should('exist')
  })
  it('has working ui for eligible applicants', () => {
    // find exact numbers for 2023
    cy.visit('/prijmy-a-vydavky')
    getInput('prijem_zo_zivnosti', '-yes').click()
    typeToInput('t1r10_prijmy', { ...withBonusInput, t1r10_prijmy: '6500' })
    typeToInput('priloha3_r11_socialne', withBonusInput)
    typeToInput('priloha3_r13_zdravotne', withBonusInput)
    getInput('zaplatenePreddavky').type('0')

    next()

    assertUrl('/zamestnanie')
    skipPage()

    assertUrl('/dohoda')
    skipPage()

    assertUrl('/partner')
    skipPage()

    assertUrl('/deti')
    getInput('hasChildren', '-yes').click()

    cy.get('[data-test="children[0].priezviskoMeno-input"]').type(
      withBonusInput.children?.[0]?.priezviskoMeno ?? '',
    )
    cy.get('[data-test="children[0].rodneCislo-input"]').type(
      withBonusInput.children?.[0]?.rodneCislo ?? '',
    )
    next()

    getInput('partner_bonus_na_deti_chce_uplatnit', '-no').click()

    next()

    assertUrl('/dochodok')
    skipPage()

    assertUrl('/prenajom')
    skipPage()

    assertUrl('/uroky')
    skipPage()

    assertUrl('/dve-percenta-rodicom')
    next()

    assertUrl('/dve-percenta')
    next()

    assertUrl('/osobne-udaje')
    typeToInput('r001_dic', withBonusInput)
    typeToInput('r003_nace', withBonusInput)
    typeToInput('r005_meno', withBonusInput)
    typeToInput('r004_priezvisko', withBonusInput)
    typeToInput('r007_ulica', withBonusInput)
    typeToInput('r008_cislo', withBonusInput)
    typeToInput('r009_psc', withBonusInput)
    getInput('r010_obec').clear() // clear value from PSC autocomplete via Posta API
    typeToInput('r010_obec', withBonusInput)
    typeToInput('r011_stat', withBonusInput)
    next()

    assertUrl('/suhrn')
    next()

    assertUrl('/iban')
    cy.get('[data-test=ineligible-message]').should('not.exist')
    next()

    getError().should('have.length', 1)

    getInput('ziadamVyplatitDanovyBonusUrokPreplatok', '-no').click()
    next()
    getError().should('have.length', 0)

    assertUrl('/vysledky')
    cy.get('.govuk-back-link').click()
    getError().should('have.length', 0)

    getInput('ziadamVyplatitDanovyBonusUrokPreplatok', '-yes').click()
    getInput('iban').should('exist')
    next()

    getError().should('have.length', 1)

    getInput('iban').type('SK6807200002891987426353')
    next()
    assertUrl('/vysledky')
  })
})

describe('Summary page', () => {
  it('has working navigation', () => {
    cy.visit('/suhrn')

    // Back button should work and be the correct page
    cy.get('[data-test=back]').click()
    assertUrl('/osobne-udaje')

    //  Go back to our page
    cy.visit('/vysledky')
  })
  it('has working ui', () => {
    cy.visit('/suhrn')

    cy.get('h1').contains('Súhrn a kontrola vyplnených údajov')
    cy.get('h2').contains('Príjmy a odvody')
  })
  it('displays correct first & last name', () => {
    cy.visit('/osobne-udaje')

    getInput('meno_priezvisko').type('Ján Such')
    cy.contains('Ján Suchal').click()
    getInput('meno_priezvisko').clear()
    getInput('meno_priezvisko').type('Jozef Mrkva') // write different name into search input
    next()

    assertUrl('/suhrn')
    cy.get('[data-test=r005_meno]').contains('Ján')
    cy.get('[data-test=r004_priezvisko]').contains('Suchal')
  })
  ;[
    '/prijmy-a-vydavky',
    '/zamestnanie',
    '/dohoda',
    '/partner',
    '/deti',
    '/deti',
    '/dochodok',
    '/uroky',
    '/prenajom',
    '/dve-percenta-rodicom',
    '/osobne-udaje',
  ].forEach((link: Route, index) => {
    it(`has working edit link to ${link}`, () => {
      cy.visit('/suhrn')
      cy.get('h2 > a').eq(index).click()
      assertUrl(link)

      // Back button should navigate back to summary page
      cy.get('[data-test=back]').click()
      cy.visit('/suhrn')
    })
  })
})

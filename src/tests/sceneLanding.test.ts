import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import SceneLanding from '../components/scenes/SceneLanding.vue'
import { setLocale } from '../composables/useLocale'
import { i18n } from '../locales/schema'

const originalScrollIntoView = Element.prototype.scrollIntoView

function mountSceneLanding() {
  return mount(SceneLanding, {
    attachTo: document.body,
    global: {
      plugins: [i18n],
      provide: {
        visibleSection: ref(''),
      },
    },
  })
}

describe('sceneLanding.vue', () => {
  beforeEach(() => {
    Element.prototype.scrollIntoView = vi.fn()
  })

  afterEach(() => {
    Element.prototype.scrollIntoView = originalScrollIntoView
    document.body.innerHTML = ''
    setLocale('en-US')
  })

  it('renders the Try Out control as a focusable anchor linked to #scene-picker', () => {
    const wrapper = mountSceneLanding()

    const tryOutLink = wrapper.get('.btn-wrap a')
    expect(tryOutLink.attributes('href')).toBe('#scene-picker')
    expect(tryOutLink.text()).toBe('Try Out')
    wrapper.unmount()
  })

  it('scrolls to #scene-picker and prevents default navigation when Try Out is clicked', async () => {
    const picker = document.createElement('section')
    picker.id = 'scene-picker'
    document.body.appendChild(picker)

    const wrapper = mountSceneLanding()
    const event = new MouseEvent('click', { bubbles: true, cancelable: true })
    wrapper.get('.btn-wrap a[href="#scene-picker"]').element.dispatchEvent(event)

    expect(event.defaultPrevented).toBe(true)
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' })
    wrapper.unmount()
  })

  it('scrolls to #scene-users when the Discover button is clicked', async () => {
    const users = document.createElement('section')
    users.id = 'scene-users'
    document.body.appendChild(users)

    const wrapper = mountSceneLanding()
    await wrapper.get('.btn-wrap button').trigger('click')

    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' })
    wrapper.unmount()
  })
})

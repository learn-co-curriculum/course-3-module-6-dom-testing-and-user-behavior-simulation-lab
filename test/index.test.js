/**
 * @jest-environment jsdom
 */

// TODO: Above is another inconsistency that can cause confusion. Refer to the last lab.
// In the package.json it inclues directives to tell jest to operate within a jest env
// So the above code is not needed. However in this lab the jest environment is not included
// in the pacakage.json. Therefore we need the above directive in order for it to work
const fs = require("fs");
const path = require("path");

// Load the HTML file into jsdom
const html = fs.readFileSync(path.resolve(__dirname, "../index.html"), "utf-8");

const {
  addElementToDOM,
  removeElementFromDOM,
  simulateClick,
  handleFormSubmit,
} = require('../index')

describe('DOM Testing and User Behavior Simulation', () => {
  beforeEach(() => {

    // TODO: In the labs for this module, this was not hard coded. It was actually loaded from 
    //       index.html. There should be some consistency has not to confuse the student
    // document.body.innerHTML = `
    //   <div id="dynamic-content"></div>
    //   <div id="error-message" class="hidden"></div>
    //   <form id="user-form">
    //     <input type="text" id="user-input" />
    //     <button type="submit">Submit</button>
    //   </form>
    // `

    document.body.innerHTML = html;

    // Load and run the script once
    require("../index.js");

    // Fire DOMContentLoaded once so the event listener gets attached
    document.dispatchEvent(new Event("DOMContentLoaded"));
  })

  it('should add an element to the DOM', () => {
    addElementToDOM('dynamic-content', 'Hello, World!')
    const dynamicContent = document.getElementById('dynamic-content')
    expect(dynamicContent.textContent).toContain('Hello, World!')
  })

  it('should remove an element from the DOM', () => {
    const element = document.createElement('div')
    element.id = 'test-element'
    document.body.appendChild(element)

    removeElementFromDOM('test-element')
    expect(document.getElementById('test-element')).toBeNull()
  })

  it('should simulate a button click and update the DOM', () => {
    simulateClick('dynamic-content', 'Button Clicked!')
    const dynamicContent = document.getElementById('dynamic-content')
    expect(dynamicContent.textContent).toContain('Button Clicked!')
  })

  it('should handle form submission and update the DOM', () => {
    const input = document.getElementById('user-input')
    input.value = 'Test Input'

    handleFormSubmit('user-form', 'dynamic-content')
    const dynamicContent = document.getElementById('dynamic-content')
    expect(dynamicContent.textContent).toContain('Test Input')
  })

  it('should display an error message for empty input', () => {
    handleFormSubmit('user-form', 'dynamic-content')
    const errorMessage = document.getElementById('error-message')
    expect(errorMessage.textContent).toBe('Input cannot be empty')
    expect(errorMessage.classList.contains('hidden')).toBe(false)
  })
})

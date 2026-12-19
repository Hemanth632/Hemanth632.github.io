// Independent, one-question illustration. No requests or stored answers.
const byId = id => document.getElementById(id)
const quiz = byId('quiz')
const panels = [quiz, byId('review'), byId('plan')]
const play = byId('play')
const choices = quiz.elements.answer
const check = byId('check')
let timer
let touring = false

function show(index, focus = false) {
  panels.forEach((panel, i) => { panel.hidden = i !== index })
  if (focus) panels[index].querySelector('h2').focus({preventScroll: true})
}

function reset(focus = false) {
  quiz.reset()
  check.disabled = true
  show(0, focus)
}

function review(focus = false) {
  const correct = choices.value === '26'
  byId('result').textContent = correct ? 'Correct! It’s 26.' : 'The answer is 26.'
  byId('feedback').textContent = correct ? 'You spotted the pattern.' : 'You chose ' + choices.value + '.'
  show(1, focus)
}

function stop() {
  clearTimeout(timer)
  touring = false
  play.textContent = '▶ Play tour'
  play.setAttribute('aria-pressed', 'false')
}

function tour(step = 0) {
  if (step === 0) {
    reset()
    touring = true
    play.textContent = '■ Stop tour'
    play.setAttribute('aria-pressed', 'true')
  } else if (step === 1) {
    choices.value = '25'
    check.disabled = false
  } else if (step === 2) {
    review()
  } else {
    show(2)
    stop()
    return
  }
  timer = setTimeout(() => tour(step + 1), [1900, 1450, 5300][step])
}

play.hidden = false
play.addEventListener('click', () => touring ? stop() : tour())
byId('try').addEventListener('click', event => {
  event.preventDefault()
  stop()
  reset(true)
  byId('preview').scrollIntoView({block: 'center'})
})
quiz.addEventListener('change', () => { stop(); check.disabled = !choices.value })
quiz.addEventListener('submit', event => {
  event.preventDefault()
  if (!choices.value) return
  stop()
  review(true)
})
byId('plan-link').addEventListener('click', () => { stop(); show(2, true) })
byId('retry').addEventListener('click', () => { stop(); reset(true) })
document.querySelector('.screen').addEventListener('pointerdown', stop)
document.querySelector('.screen').addEventListener('focusin', stop)
document.addEventListener('visibilitychange', () => { if (document.hidden) stop() })
stop()
reset()

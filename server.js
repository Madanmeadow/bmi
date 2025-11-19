const express = require('express')
const path = require('path')

const app = express()

app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'hbs')

app.use(express.static(path.join(__dirname, 'public')))

// home page with form
app.get('/', function (req, res) {
  res.render('bmi_home', { title: 'BMI Calculator' })
})

// calculate BMI
app.get('/calculate', function (req, res) {

  let height = parseFloat(req.query.height)
  let weight = parseFloat(req.query.weight)

  // validation
  if (!height || !weight || height <= 0 || weight <= 0) {
    return res.render('bmi_result', {
      title: 'BMI Result',
      errorMessage: 'Please enter valid numbers.'
    })
  }

  let bmi = weight / (height * height)
  bmi = bmi.toFixed(2)

  res.render('bmi_result', {
    title: 'BMI Result',
    height,
    weight,
    bmi
  })

})

const PORT = 3001
app.listen(PORT, function () {
  console.log(`BMI app running at http://localhost:${PORT}`)
})

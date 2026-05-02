const mineflayer = require('mineflayer')

const config = {
  host: 'Stonecraft567.aternos.me',
  port: 58566,
  username: 'Bot_24h',
  version: '1.20.6'
}

let bot

function startBot() {
  console.log('🔄 Connecting...')

  bot = mineflayer.createBot(config)

  bot.once('spawn', () => {
    console.log('✅ Bot joined server')

    setInterval(() => {
      smartMove()
      handleSleep()
    }, 20000)
  })

  // 🔁 الحركة
  function smartMove() {
    const actions = ['forward', 'back', 'left', 'right']
    const action = actions[Math.floor(Math.random() * actions.length)]

    bot.setControlState(action, true)

    setTimeout(() => {
      bot.setControlState(action, false)
    }, 1500)

    if (Math.random() > 0.6) {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 400)
    }

    bot.look(
      bot.entity.yaw + (Math.random() - 0.3),
      bot.entity.pitch + (Math.random() - 0.3),
      true
    )
  }

  // 🌙 النوم (لو فيه سرير)
  function handleSleep() {
    if (!bot.time) return

    const time = bot.time.timeOfDay

    if (time > 13000 && !bot.isSleeping) {
      const bed = bot.findBlock({
        matching: block => bot.isABed(block)
      })

      if (bed) {
        bot.sleep(bed).catch(() => {})
      }
    }

    if (time < 1000 && bot.isSleeping) {
      bot.wake().catch(() => {})
    }
  }

  // 💀 لما يموت
  bot.on('death', () => {
    console.log('💀 Bot died')
  })

  // 🔁 أهم حاجة: لما يعمل respawn
  bot.on('respawn', () => {
    console.log('♻️ Bot respawned and back alive')
  })

  // ❌ لو خرج يرجع يدخل
  bot.on('end', () => {
    console.log('❌ Disconnected... retrying in 5s')
    setTimeout(startBot, 5000)
  })

  bot.on('error', (err) => {
    console.log('⚠️ Error:', err.message)
  })

  bot.on('kicked', (reason) => {
    console.log('⚠️ Kicked:', reason)
  })
}

startBot()
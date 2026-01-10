import { useEffect, useRef, useState } from 'react'
import sound from './assets/sounds/button_click.mp3'
import bgs from './assets/sounds/[No Copyright Background Music] Chill Summer Travel Vlog ｜ Never Gonna by Moavii.mp3'
import 'remixicon/fonts/remixicon.css'

function App(): React.JSX.Element {
  const [show, setShow] = useState(true)
  // @ts-ignore TS你管你妈呢，滚

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const bgp = new Audio(bgs)
  useEffect(() => {
    setTimeout(() => {
      setShow(false)
    }, 5000)
  }, [])
  const p = (): void => {
    const audio = new Audio(sound)
    audio.play()
  }
  const r = useRef<HTMLElement>(null)
  return (
    <>
      {show && (
        <div className="bg-white text-black w-screen h-screen text-center flex flex-col items-center justify-center text-3xl">
          <span id="tips">健康游戏忠告</span>
          抵制不良游戏，拒绝盗版游戏。
          <br />
          注意自我保护，谨防受骗上当。
          <br />
          适度游戏益脑，沉迷游戏伤身。
          <br />
          合理安排时间，享受健康生活。
          <br />
        </div>
      )}
      <div
        id="game"
        className="w-screen h-screen bg-white flex justify-center items-center flex-col"
      >
        <h1 className="text-amber-400 font-bold text-6xl">纯净海岛求生</h1>
        <div id="button" className="mt-5!">
          <button className="new" onClick={p}>
            建立新存档
          </button>
          <br />
          <button className="new" onClick={p}>
            玩旧存档
          </button>
        </div>
        <i
          className="ri-volume-off-vibrate-fill"
          ref={r}
          onClick={() => {
            const x = r.current?.classList.contains('ri-volume-off-vibrate-fill')
            r.current?.classList.remove(x ? 'ri-volume-off-vibrate-fill' : 'ri-volume-up-fill')
            r.current?.classList.add(x ? 'ri-volume-up-fill' : 'ri-volume-off-vibrate-fill')
            r.current!.innerText = x ? '静音中' : '播放中'
          }}
        >
          静音中
        </i>
      </div>
    </>
  )
}

export default App

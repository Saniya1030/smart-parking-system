import { Client } from '@stomp/stompjs'
import SockJS from 'sockjs-client'

let stompClient = null

export function connectSocket(onConnected) {
  if (stompClient && stompClient.active) {
    return stompClient
  }

  stompClient = new Client({
    webSocketFactory: () =>
      new SockJS(import.meta.env.VITE_WS_URL || 'http://localhost:8080/ws'),

    reconnectDelay: 5000,

    debug: (str) => console.log(str),

    onConnect: () => {
      console.log("✅ Connected")

      if (onConnected) {
        onConnected(stompClient)
      }
    },

    onStompError: (frame) => {
      console.error(frame)
    }
  })

  stompClient.activate()

  return stompClient
}
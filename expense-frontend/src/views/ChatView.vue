<template>

<div class="container">

<h2>Expense Chat</h2>

<div v-for="msg in messages" :key="msg.id">
  <b>{{msg.sender}}</b>: {{msg.message}}
</div>

<input v-model="message" placeholder="Type message"/>

<button @click="sendMessage">Send</button>

</div>

</template>

<script setup>

import {ref, onMounted} from "vue"
import api from "@/services/api"

const message = ref("")
const messages = ref([])

const loadMessages = async () => {
  const res = await api.get("/chat/messages")
  messages.value = res.data
}

const sendMessage = async () => {

  await api.post("/chat/send",{
    message: message.value
  })

  message.value=""
  loadMessages()
}

onMounted(()=>{
 loadMessages()
})

</script>
<template>
  <div class="container">
    <h2>Add Expense</h2>

    <label>Title</label>
    <input v-model="title" type="text" />

    <label>Category</label>
    <select v-model="category">
      <option disabled value="">Select Category</option>
      <option>FOOD</option>
      <option>TRAVEL</option>
      <option>STAY</option>
      <option>OTHERS</option>
    </select>

    <label>Amount (₹)</label>
    <input v-model.number="amount" type="number" />

    <label>Date</label>
    <input v-model="expenseDate" type="date" />

    <label>Description</label>
    <textarea v-model="description"></textarea>

    <label>Upload Receipt</label>
<input type="file" @change="handleFileUpload" />

    <button @click="submitExpense">Submit</button>
    <button @click="$router.push('/dashboard')">Back</button>

    <p class="error">{{ error }}</p>
    <p class="success">{{ success }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import api from "@/services/api"

const title = ref<string>("")
const category = ref<string>("")
const amount = ref<number | null>(null)
const expenseDate = ref<string>("")
const description = ref<string>("")
  const receiptUrl = ref<string>("")

const error = ref<string>("")
const success = ref<string>("")

const validateForm = (): boolean => {

  if (!title.value) {
    error.value = "Title is required"
    return false
  }

  if (!category.value) {
    error.value = "Category is required"
    return false
  }

  if (!amount.value || amount.value <= 0) {
    error.value = "Amount must be greater than 0"
    return false
  }

  if (!expenseDate.value) {
    error.value = "Date is required"
    return false
  }

  error.value = ""
  return true
}

const submitExpense = async () => {
  success.value = ""
  error.value = ""

  if (!validateForm()) return

  try {

await api.post('/expenses', {
  title: title.value,
  description: description.value,
  amount: amount.value,
  category: category.value,
  expenseDate: expenseDate.value,
  receiptUrl: receiptUrl.value,
  userId: JSON.parse(localStorage.getItem('user') || '{}').id
})

    success.value = "Expense submitted successfully"

    title.value = ""
    category.value = ""
    amount.value = null
    expenseDate.value = ""
    description.value = ""
  } catch (err: any) {
    error.value = err.response?.data || "Server error"
  }
}

const handleFileUpload = async (event: any) => {

  const file = event.target.files[0]

  const formData = new FormData()
  formData.append("file", file)

  const res = await api.post("/files/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  })

  receiptUrl.value = res.data
}
</script>

<style scoped>
/* .container {
  width: 400px;
  margin: 50px auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.error {
  color: red;
}

.success {
  color: green;
} */

 .container {
  width: 420px;
  margin: 60px auto;
  padding: 30px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 6px 18px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  font-family: Arial, Helvetica, sans-serif;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
}

/* Labels */

label {
  font-weight: 600;
  margin-top: 10px;
}

/* Inputs */

input,
select,
textarea {
  padding: 10px;
  margin-top: 5px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 14px;
}

textarea {
  resize: vertical;
  min-height: 70px;
}

/* Input focus */

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: #3b82f6;
}

/* Buttons */

button {
  margin-top: 15px;
  padding: 10px;
  border: none;
  border-radius: 6px;
  background: #3b82f6;
  color: white;
  font-weight: 600;
  cursor: pointer;
}

button:hover {
  background: #2563eb;
}

/* Secondary button */

button:nth-child(2) {
  background: #6b7280;
}

button:nth-child(2):hover {
  background: #4b5563;
}

/* Messages */

.error {
  color: #dc2626;
  margin-top: 10px;
  font-weight: 500;
}

.success {
  color: #16a34a;
  margin-top: 10px;
  font-weight: 500;
}
</style>
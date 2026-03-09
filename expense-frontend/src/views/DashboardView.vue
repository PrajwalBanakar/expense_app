<template>
  <div class="container">
    <h2>My Dashboard</h2>

    <!-- <div class="filters">
      <input type="date" v-model="fromDate" />
      <input type="date" v-model="toDate" />
      <button @click="applyFilter">Filter</button>
    </div> -->

    <div class="summary">
      <h3>Total Spend: ₹{{ total }}</h3>
      <canvas id="categoryChart"></canvas>
    </div>

    <h3>Expense List</h3>
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Category</th>
          <th>Amount</th>
          <th>Description</th>
          <th>Receipt</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="exp in expenses" :key="exp.id">
          <td>{{ exp.expenseDate }}</td>
          <td>{{ exp.category }}</td>
          <td>₹{{ exp.amount }}</td>
          <td>{{ exp.description }}</td>
          <td>
  <a :href="'http://localhost:8080/' + exp.receiptUrl" target="_blank">
    View
  </a>
</td>
        </tr>
      </tbody>
    </table>

    <button @click="$router.push('/expense')">Add Expense</button>
    <button @click="logout">Logout</button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"
import api from "@/services/api"
import Chart from "chart.js/auto"
import router from "@/router"

interface Expense {
  id: number
  category: string
  amount: number
  expenseDate: string
  description: string
  receiptUrl: string
}

const expenses = ref<Expense[]>([])
const total = ref<number>(0)
const fromDate = ref<string>("")
const toDate = ref<string>("")

let chartInstance: any = null

const loadExpenses = async () => {

  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const res = await api.get(`/expenses/user/${user.id}`, {
    params: {
      start: fromDate.value || null,
      end: toDate.value || null
    }
  })

  expenses.value = res.data
}

const applyFilter = async () => {
  await loadExpenses()
  await loadSummary()
}

const logout = () => {
  localStorage.removeItem("user");
  router.push("/")
}

const loadSummary = async () => {
const user = JSON.parse(localStorage.getItem('user') || '{}')

const res = await api.get(`/expenses/user/${user.id}/summary`, {
  params: {
    start: fromDate.value || null,
    end: toDate.value || null
  }
})

  total.value = res.data.total

  const categories = Object.keys(res.data.byCategory)
  const values = Object.values(res.data.byCategory)

  if (chartInstance) {
    chartInstance.destroy()
  }

  chartInstance = new Chart(
    document.getElementById("categoryChart") as HTMLCanvasElement,
    {
      type: "pie",
      data: {
        labels: categories,
        datasets: [
          {
            data: values
          }
        ]
      }
    }
  )
}

onMounted(() => {
  loadExpenses()
  loadSummary()
})
</script>

<style scoped>
/* .container {
  padding: 30px;
}

table {
  width: 100%;
  margin-top: 20px;
  border-collapse: collapse;
}

th, td {
  border: 1px solid #ddd;
  padding: 8px;
} */

 .container {
  padding: 40px;
  max-width: 1100px;
  margin: auto;
  font-family: Arial, Helvetica, sans-serif;
}

/* Page Title */

h2 {
  margin-bottom: 20px;
}

/* Summary Card */

.summary {
  background: white;
  padding: 25px;
  border-radius: 10px;
  margin-bottom: 30px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  width: 400px;
}

.summary h3 {
  margin-bottom: 20px;
}

/* Chart */

#categoryChart {
  max-width: 300px;
}

/* Table Styling */

table {
  width: 100%;
  margin-top: 20px;
  border-collapse: collapse;
  background: white;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

thead {
  background: #3b82f6;
  color: white;
}

th, td {
  padding: 12px;
  text-align: left;
}

tbody tr:nth-child(even) {
  background: #f5f5f5;
}

tbody tr:hover {
  background: #e6f0ff;
}

/* Buttons */

button {
  margin-top: 20px;
  margin-right: 10px;
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  background: #3b82f6;
  color: white;
  cursor: pointer;
  font-weight: 600;
}

button:hover {
  background: #2563eb;
}
</style>
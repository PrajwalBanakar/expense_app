<template>
  <div class="container">
    <h2>Admin Dashboard</h2>

    <div class="filters">
      <input type="date" v-model="fromDate" />
      <input type="date" v-model="toDate" />
      <button @click="loadSummary">Filter</button>
    </div>

    <h3>Total Company Spend: ₹{{ total }}</h3>

    <canvas id="adminChart"></canvas>

    <h3>All Expenses</h3>
    <table>
      <thead>
        <tr>
          <th>Employee ID</th>
          <th>Employee Email</th>
          <th>Date</th>
          <th>Category</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="exp in expenses" :key="exp.id">
          <td>{{ exp.user.id }}</td>
          <td>{{ exp.user.email }}</td>
          <td>{{ exp.expenseDate }}</td>
          <td>{{ exp.category }}</td>
          <td>₹{{ exp.amount }}</td>
        </tr>
      </tbody>
    </table>
    <button @click="logout">Logout</button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"
import api from "@/services/api"
import Chart from "chart.js/auto"
import router from "@/router"

const expenses = ref<any[]>([])
const total = ref<number>(0)
const fromDate = ref("")
const toDate = ref("")

let chartInstance: any = null

// const loadAllExpenses = async () => {
//   const res = await api.get("/expenses/admin/all")
//   expenses.value = res.data
// }

const loadAllExpenses = async () => {

  const res = await api.get("/expenses/admin/all", {
    params: {
      start: fromDate.value || null,
      end: toDate.value || null
    }
  })

  expenses.value = res.data
}

const logout = () => {
  localStorage.removeItem("user");
  router.push("/")
}


const loadSummary = async () => {
  const res = await api.get("/expenses/admin/category-summary", {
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

  // chartInstance = new Chart(
  //   document.getElementById("adminChart") as HTMLCanvasElement,
  //   {
  //     type: "bar",
  //     data: {
  //       labels: categories,
  //       datasets: [
  //         {
  //           data: values
  //         }
  //       ]
  //     }
  //   }
  // )

  chartInstance = new Chart(
  document.getElementById("adminChart") as HTMLCanvasElement,
  {
    type: "bar",
    data: {
      labels: categories,
      datasets: [
        {
          label: "Expense Amount (₹)",
          data: values,
          backgroundColor: "#3b82f6"
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true
        }
      }
    }
  }
)
  await loadAllExpenses()
}

onMounted(() => {
  loadAllExpenses()
  loadSummary()
})
</script>

<style scoped>
.container {
  padding: 30px;
  max-width: 1100px;
  margin: auto;
  font-family: Arial, Helvetica, sans-serif;
}

h2 {
  margin-bottom: 20px;
}

/* Filters */

.filters {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.filters input {
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #ccc;
}

.filters button {
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  background: #3b82f6;
  color: white;
  font-weight: 600;
  cursor: pointer;
}

.filters button:hover {
  background: #2563eb;
}

/* Chart */

canvas {
  margin: 20px 0;
  max-height: 350px;
}

/* Table */

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  background: white;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

th {
  background: #f3f4f6;
  font-weight: 600;
}

th, td {
  padding: 10px;
  border: 1px solid #e5e7eb;
  text-align: left;
}

/* Hover rows */

tbody tr:hover {
  background: #f9fafb;
}

/* Logout button */

button {
  margin-top: 20px;
  padding: 10px 18px;
  border: none;
  border-radius: 6px;
  background: #ef4444;
  color: white;
  font-weight: 600;
  cursor: pointer;
}

button:hover {
  background: #dc2626;
}
</style>
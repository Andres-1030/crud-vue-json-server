<template>
  <div>
    <h1>Employee List</h1>

    <table border="1" cellpadding="10">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Position</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="employee in employees" :key="employee.id">
          <td>{{ employee.id }}</td>
          <td>{{ employee.name }}</td>
          <td>{{ employee.email }}</td>
          <td>{{ employee.position }}</td>

          <td>
            <RouterLink :to="`/edit/${employee.id}`">
              Edit
            </RouterLink>

            |

            <button @click="deleteEmployee(employee.id)">
              Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import axios from 'axios'
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

const employees = ref([])

const getEmployees = async () => {
  const response = await axios.get('http://localhost:3000/employees')
  employees.value = response.data
}

const deleteEmployee = async (id) => {
  await axios.delete(`http://localhost:3000/employees/${id}`)
  getEmployees()
}

onMounted(() => {
  getEmployees()
})
</script>
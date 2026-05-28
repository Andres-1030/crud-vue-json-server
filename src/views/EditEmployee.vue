<template>
  <div>
    <h1>Edit Employee</h1>

    <form @submit.prevent="updateEmployee">
      <div>
        <label>Name</label>
        <input type="text" v-model="employee.name" required />
      </div>

      <br />

      <div>
        <label>Email</label>
        <input type="email" v-model="employee.email" required />
      </div>

      <br />

      <div>
        <label>Position</label>
        <input type="text" v-model="employee.position" required />
      </div>

      <br />

      <button type="submit">Update Employee</button>
    </form>
  </div>
</template>

<script setup>
import axios from 'axios'
import { reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const employee = reactive({
  name: '',
  email: '',
  position: '',
})

const getEmployee = async () => {
  const response = await axios.get(
    `http://localhost:3000/employees/${route.params.id}`
  )

  employee.name = response.data.name
  employee.email = response.data.email
  employee.position = response.data.position
}

const updateEmployee = async () => {
  await axios.put(
    `http://localhost:3000/employees/${route.params.id}`,
    employee
  )

  router.push('/')
}

onMounted(() => {
  getEmployee()
})
</script>
<template>
  <div>
    <h1>Add Employee</h1>

    <form @submit.prevent="addEmployee">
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

      <button type="submit">Add Employee</button>
    </form>
  </div>
</template>

<script setup>
import axios from 'axios'
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const employee = reactive({
  name: '',
  email: '',
  position: '',
})

const addEmployee = async () => {
  await axios.post('http://localhost:3000/employees', employee)

  router.push('/')
}
</script>
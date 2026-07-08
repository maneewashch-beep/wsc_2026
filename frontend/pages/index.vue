<template>
    <div style="padding: 20px;">
        <h1> Login </h1> <br> <br>
        Username : <br> <br> 
        <input type="text" v-model="user"> <br> <br>
        Password : <br> <br>
        <input type="text" v-model="pass"> <br> <br>

        <button @click="login(user,pass)"> Login</button>
    </div>
</template>

<script setup>
import { useService } from '../composables/service';
const { login } = useService();

const user = ref("")
const pass = ref("")

</script>

<style lang="scss" scoped>

</style>
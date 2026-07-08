<template>
    <div style="padding: 20px">
        <h1> Canddiate </h1>
        <button @click="logout()"> ออกจากระบบ </button>
        <hr> 

        <h2> คำถาม Task :</h2>
         <ul>
            <li v-for="task in tasks" :key="task.id">
                {{  task.title }} <br> {{ task.description }}
            </li>
        </ul>

    </div>
</template>

<script setup>
import { useService } from "../../composables/service";
const { gettasks, getMySubmission, createSubmission , updateSubmission , getMyResult, logout } = useService();

const tasks = ref("")
const result = ref(null)
const frontUrl = ref("")
const backUrl = ref("")

onMounted(async () => {
    tasks.value = await gettasks();
    const mysub = await getMySubmission();
    if (mysub) {
        frontUrl.value = mysub.frontend_url
        backUrl.value = mysub.backend_url
    }

    result.value = await getMyResult();
})

</script>

<style lang="scss" scoped>

</style>
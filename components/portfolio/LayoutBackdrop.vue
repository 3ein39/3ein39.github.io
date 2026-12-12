<template>
    <div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 h-[60rem] overflow-hidden">
        <div :class="glowClass" class="absolute inset-0" />
    </div>
</template>

<script setup>
defineProps({
    glowClass: {
        type: String,
        required: true,
    },
})
</script>

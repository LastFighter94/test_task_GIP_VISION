<script setup lang="ts">
import { nextTick, onMounted, ref, useTemplateRef } from 'vue'
import { messages } from '../i18n'
import UiButton from '../ui/UiButton.vue'
import UiTextField from '../ui/UiTextField.vue'

const emit = defineEmits<{
  submit: [name: string, showNameRequired: () => void]
  cancel: []
}>()
const field = useTemplateRef('projectName')
const name = ref('')
const nameRequired = ref(false)

onMounted(() => field.value?.focus())

async function showNameRequired() {
  nameRequired.value = true
  await nextTick()
  field.value?.focus()
}

function submit() {
  emit('submit', name.value, showNameRequired)
}
</script>

<template>
  <section class="create-project" aria-labelledby="create-project-title">
    <h1 id="create-project-title" class="screen-title">
      {{ messages.createProject.title }}
    </h1>

    <form class="create-project__form" @submit.prevent="submit">
      <UiTextField
        id="project-name"
        ref="projectName"
        v-model="name"
        type="text"
        autocomplete="off"
        aria-required="true"
        :label="messages.createProject.name"
        :error="nameRequired ? messages.createProject.nameRequired : undefined"
        @update:model-value="nameRequired = false"
      />
      <div class="create-project__actions">
        <UiButton type="submit">
          {{ messages.createProject.submit }}
        </UiButton>
        <UiButton variant="secondary" @click="emit('cancel')">
          {{ messages.createProject.cancel }}
        </UiButton>
      </div>
    </form>
  </section>
</template>

<style>
.create-project {
  padding: clamp(1.25rem, 2.65vw, 2.625rem);
  padding-bottom: clamp(1.25rem, 2.53vw, 2.5rem);
  border-radius: var(--radius-panel);
  background-color: var(--color-intro);
}

.create-project__form {
  margin-top: 1.9375rem;
}

.create-project__actions {
  display: grid;
  grid-template-columns: minmax(11.25rem, max-content) minmax(10.25rem, max-content);
  gap: 1.125rem;
  margin-top: var(--space-8);
}

@media (max-width: 36rem) {
  .create-project__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
    margin-top: var(--space-6);
  }
}
</style>

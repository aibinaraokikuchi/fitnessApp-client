import { Modal } from 'bootstrap'

export const showModal = (id) => {
  const modalElement = document.getElementById(id)
  if (modalElement) {
    const modal = new Modal(modalElement)
    modal.show()
  }
}

export const hideModal = (id) => {
  const modalElement = document.getElementById(id)
  if (modalElement) {
      const modal = Modal.getInstance(modalElement)
      if (modal) {
        modal.hide()

        // Remove backdrop if it persists
        document.querySelectorAll('.modal-backdrop').forEach(el => el.remove())
      }
    }
}
import { useConfirmStore } from '@/stores/confirm.store'

export function useConfirm() {
    const store = useConfirmStore()
    return (message: string, title = 'Apakah kamu yakin?') => store.open(title, message)
}
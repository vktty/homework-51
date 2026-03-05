import { Button } from "antd"
import { toast } from "react-toastify"

export const ToDoButton = () => {
    const handleClick = () => {
        toast('Redirecting to \'To-Do\'`s page', {
            className: "toast-background",
            progressClassName: "toast-progress-bar",
        })
    }
    return (
        <Button color="volcano" variant="solid" onClick={handleClick} style={{marginTop: '15px'}}>Check out all 'To-Do'</Button>
    )
}

export const CompletedButton = () => {
    const handleClick = () => {
        toast('Redirecting to \'Completed Task\'`s page', {
            className: "toast-background",
            progressClassName: "toast-progress-bar",
        })
    }
    return (
        <Button color="volcano" variant="solid" onClick={handleClick} style={{marginTop: '15px'}}>Check out all 'Completed Task'</Button>
    )
}
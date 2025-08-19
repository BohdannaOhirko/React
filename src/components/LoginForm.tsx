import PasswordInput from "./PasswordInput";

const LoginForm=()=>{
    return <form>
        <div>
            <label className="label-name" htmlFor="username" >Username</label>
            <input type="text" id="username" placeholder="username" />
        </div>
       <PasswordInput/>
         <div>
            <button type="button">Enter</button>
        </div>
    </form>
}

export default LoginForm;
import { Autocomplete } from "@mui/material";
import Input from "./component/Input";

export default function () {
    return <div className="w-full h-full">
        <div className="w-96 h-fit">
            {/* <Input type={"email"}/> */}
            <Autocomplete/>
        </div>
    </div>
}
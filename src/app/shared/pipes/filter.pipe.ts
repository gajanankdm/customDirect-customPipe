import { Pipe, PipeTransform } from "@angular/core";
import { IPlayer } from "../models/player";


@Pipe({
    name:'filter'
})
export class filterypipe implements PipeTransform{
    transform(value:IPlayer[],seachValue:string):IPlayer[] {

        return value.filter(a=>{
            return a.country.toLocaleLowerCase().includes(seachValue)||a.name.toLocaleLowerCase().includes(seachValue)
        })
       
    }

}
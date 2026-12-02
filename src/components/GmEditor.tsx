import type { GameSystem } from "../types/system";
import { addVariable, addVariableSet, removeVariable, removeVariableSet, updateVariable, updateVariableSet } from "../lib/template";

interface Props
{
    system:GameSystem;
    onChange:(next:GameSystem) => void;
}

export default function GmEditor({system,onChange}:Props)
{
    return(
         <section>
             <h2>GM界面·规则设置</h2>
                <button onClick={() => onChange(addVariableSet(system))}>添加集</button>

                     <ul>
                         {system.variableSets.map(set => (
                              <li key={set.id}>
                                  <input
                                     value={set.name}
                                     onChange={e => onChange(
                                          updateVariableSet(system,set.id,{name:e.target.value})
                                    )}
                                 />
                                <span>({set.variables.length} 个变量)</span>
                                <button onClick={() => onChange(addVariable(system,set.id))}>+ 变量</button>
                                 <button onClick={() => onChange(removeVariableSet(system,set.id))}>删除集</button>
                            </li>
                          ))}
                    </ul>
            </section>
         );
}
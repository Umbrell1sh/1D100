import type { GameSystem } from "../types/system";
import { addVariable, addVariableSet, removeVariable, removeVariableSet, updateVariable, updateVariableSet } from "../lib/template";
import { addTag, addTagSet, removeTag, removeTagSet, updateTag, updateTagSet } from "../lib/template";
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

                    <h2>标签集</h2>
                    <button onClick={() => onChange(addTagSet(system))}>添加标签集</button>

                    {system.tagSets.map(ts => (
                        <div key={ts.id} style={{border:'1px solid #999',marginTop: 10,padding:10}}>
                            <input
                                value={ts.name}
                                onChange={e => onChange(
                                    updateTagSet(system,ts.id,{name:e.target.value})
                                )}
                            />
                            <ul>
                                {ts.tags.map(tag => (
                                    <li key={tag.id}>
                                        <input
                                            value={tag.label}
                                            onChange={e => onChange(updateTag(system, ts.id, tag.id, { label: e.target.value }))}
                                        />
                                        <input
                                            value={tag.description ?? ''}
                                            placeholder="描述"
                                            onChange={e => onChange(updateTag(system, ts.id, tag.id, { description: e.target.value }))}
                                        />

                                        <select
                                            value={tag.excludes?.[0] ?? ''}
                                            onChange={e =>
                                                onChange(updateTag(system, ts.id, tag.id, {
                                                    excludes: e.target.value ? [e.target.value] : [],
                                                }),
                                            )
                                        }
                                    >

                                        <option value="">无对立</option>
                                        {system.tagSets.flatMap(x =>
                                            x.tags
                                                .filter(t => t.id !== tag.id)
                                                .map(t => (
                                                    <option key={t.id} value={t.id}>
                                                        {x.name} / {t.label}
                                                    </option>
                                                )),
                                        )}

                                        </select>
                                        
                                        <select
                                            value={tag.cost ?.poolVariableId ?? ''}
                                            onChange = {e => onChange(updateTag(system, ts.id, tag.id, { 
                                                cost: e.target.value 
                                                ? { poolVariableId: e.target.value, up: tag.cost?.up ?? 1 } : undefined }),
                                            )
                                        }
                                        >
                                            <option value="">无消耗</option>
                                            {system.variableSets
                                                .filter(s => s.kind === 'pool')
                                                .flatMap(s => s.variables
                                                .map(v => (
                                                    <option key={v.id} value={v.id}>
                                                        {v.name}
                                                    </option>
                                                )),
                                                )}
                                        </select>

                                        {tag.cost && (
                                            <input
                                                type="number"
                                                value={tag.cost.up}
                                                onChange={e => onChange(
                                                                    updateTag(system, ts.id, tag.id, { 
                                                                        cost: { ...tag.cost!, up: Number(e.target.value) },
                                                                     }),
                                                                )
                                                            }
                                                        />
                                                    )}

                                        {tag.effects?.map((eff, i) =>(
                                            <span key={i}>
                                                <select
                                                    value={eff.variableId}
                                                    onChange={e => 
                                                        onChange(
                                                            updateTag(system, ts.id, tag.id, {
                                                                effects: (tag.effects ?? []).map((x,j) =>
                                                                    j === i ? {...x, variableId: e.target.value } : x,
                                                            ),
                                                        }),
                                                    )
                                                }
                                            >
                                                <option value=''>选择变量</option>
                                                {system.variableSets
                                                    .filter(s => s.kind !== 'pool')
                                                    .flatMap(s =>
                                                        s.variables.map(v => (
                                                            <option key={v.id} value={v.id}>
                                                                {s.name} / {v.name}
                                                            </option>
                                                        )),
                                                    )}
                                            </select>
                                            <input
                                                type="number"
                                                value={eff.delta}
                                                onChange={e => 
                                                    onChange(
                                                        updateTag(system, ts.id, tag.id, {
                                                            effects: (tag.effects ?? []).map((x,j) =>
                                                                j === i ? {...x, delta: Number(e.target.value) } : x,
                                                            ),
                                                        }),
                                                    )
                                                }
                                            />
                                                    </span>
                                                    ))}
                                                    <button
                                                        onClick={() => 
                                                            onChange(
                                                                updateTag(system, ts.id, tag.id, {
                                                                    effects: [...(tag.effects ?? []), {
                                                                        variableId: '', delta: 1}],
                                                                }),
                                                            )
                                                        }
                                                    >
                                                        添加效果
                                                    </button>
                                        <button onClick={() => onChange(removeTag(system, ts.id, tag.id))}>删除标签</button>
                                    </li>
                                ))}
                            </ul>

                            <button onClick={() => onChange(addTag(system, ts.id))}>添加标签</button>
                        </div>
                        ))}
            </section>
         );
}
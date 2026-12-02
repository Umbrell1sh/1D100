//模板数据修改层

import type { GameSystem, Setkind, Variable, VariableSet } from "../types/system";

function newId(prefix:string):string
{
    return prefix + '_' + Math.random().toString(36).slice(2,8);
}

//添加集
export function addVariableSet(system: GameSystem, name = '新集', kind: Setkind = 'normal'): GameSystem
{
    const set: VariableSet = {id: newId('vs'), name, kind, variables: []};
    return {...system, variableSets: [...system.variableSets, set]};
}

//删除集
export function removeVariableSet(system: GameSystem, setId: string): GameSystem
{
    return {...system, variableSets: system.variableSets.filter(s => s.id !== setId)};
}

//更改集名称、类型
export function updateVariableSet
(
    system: GameSystem, 
    setId: string,
    path:Partial<Omit<VariableSet, 'id' | 'variables'>>,
    ): GameSystem{
            return {
                ...system,
                variableSets: system.variableSets.map(s => s.id === setId ? {...s, ...path} : s)
            };
        }
//添加变量
export function addVariable(system: GameSystem, setId: string, name = '新变量'): GameSystem
{
    return {
        ...system,
        variableSets: system.variableSets.map(s => 
            s.id === setId 
            ? {...s, variables: [...s.variables, {id: newId('v'), name, initial: 0,min: 0,max: 99}]}
            : s,
        ),
    };      
}

//更改变量
export function updateVariable(
    system: GameSystem,
    setId: string,
    variableId: string,
    patch: Partial<Variable>,
): GameSystem{
    return{
        ...system,
        variableSets: system.variableSets.map(s =>
            s.id === setId
            ? {...s, variables: s.variables.map(v => v.id === variableId ? {...v, ...patch} : v)}
            : s,
        ),
    };
}

//删除变量
export function removeVariable(system: GameSystem, setId: string, variableId: string): GameSystem
{
    return {
        ...system,
        variableSets: system.variableSets.map(s =>
            s.id === setId
            ? {...s, variables: s.variables.filter(v => v.id !== variableId)}
            : s,
        ),
    };
}
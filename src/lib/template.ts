//模板数据修改层

import type { GameSystem, Setkind, Tag, TagSet, Variable, VariableSet, FieldDef, FieldType } from "../types/system";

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

//添加标签集
export function addTagSet(system: GameSystem, name = '新标签集'): GameSystem
{
    const set: TagSet = {id: newId('ts'), name, tags: []};
    return {...system, tagSets: [...system.tagSets, set]};
}

//删除标签集
export function removeTagSet(system: GameSystem, tagSetId: string): GameSystem
{
    return {...system, tagSets: system.tagSets.filter(s => s.id !== tagSetId)};
}

//更改标签集名称
export function updateTagSet(
    system: GameSystem,
    tagSetId: string,
    patch: Partial<Omit<TagSet, 'id' | 'tags'>>,
): GameSystem{
    return {
        ...system,
        tagSets: system.tagSets.map(s => s.id === tagSetId ? {...s, ...patch} : s)
    };
}

//添加标签
export function addTag(system: GameSystem, tagSetId: string, label = '新标签'): GameSystem
{
    return {
        ...system,
        tagSets: system.tagSets.map(s =>
            s.id === tagSetId
            ?{
                ...s,
                tags: [...s.tags, {id: newId('t'), label, description: '', effects: [], cost: undefined, excludes: []}]
            }
            : s,
        ),
    };
}

//更改标签
export function updateTag(
    system: GameSystem,
    tagSetId: string,
    tagId: string,
    patch: Partial<Tag>,
): GameSystem{
    return{
        ...system,
        tagSets: system.tagSets.map(s =>
            s.id === tagSetId
            ? {...s, tags: s.tags.map((t) => (t.id === tagId ? {...t, ...patch} : t))}
            : s,
        ),
    };
}

//删除标签
export function removeTag(system: GameSystem, tagSetId: string, tagId: string): GameSystem
{
    return {
        ...system,
        tagSets: system.tagSets.map(s =>
            s.id === tagSetId
            ? {...s, tags: s.tags.filter(t => t.id !== tagId)}
            : s,
        ),
    };
}

//字段
export function addField(
    system: GameSystem,
    group = '属性',
    label = '新字段',
    type: FieldType = 'number',
    ): GameSystem{
        return {
            ...system,
            fields: [...system.fields, {id: newId('f'), label, group, type}],
        };
    }

    //更改字段
    export function updateField(
        system: GameSystem,
        fieldId: string,
        patch: Partial<FieldDef>,
    ): GameSystem{
        return{
            ...system,
            fields: system.fields.map((f) => (f.id === fieldId ? {...f, ...patch} : f))
        };
    }

//删除字段
export function removeField(
    system: GameSystem,
    fieldId: string
    ): GameSystem{
    return{
        ...system,
        fields: system.fields.filter(f => f.id !== fieldId)
    };
}
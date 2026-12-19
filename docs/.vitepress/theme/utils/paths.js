export const base = '/fairytale/';

const story = "story";
const ark = "ark";

const pages = "pages";
const meta = "meta";
const guide = "guide";
const persons = "persons";
const dev_log = "dev-log";

const behind_the_scenes = "scenes_behind";
const glossary = "glossary";
const changelog = "changelog";


export function get_path_story_ark(number_ark,number_story) {
  return `/${story}/${ark}${number_ark}/${number_story}`;
}

export function get_path_glossary_person(person = "None") {
    if (person === "None") {
        return `/${pages}/${guide}/index`;
    }
    return `/${pages}/${guide}/${glossary}${person}`;
}

export function get_path_person(person = "None") {
    if (person === "None") {
        return `/${pages}/${persons}/index`;
    }
    return `/${pages}/${persons}/${person}`;
}

export function get_path_changelog() {
  return `/${pages}/${dev_log}/${changelog}`;
}

export function get_path_behind_the_scenes() {
  return `/${pages}/${meta}/${behind_the_scenes}`;
}
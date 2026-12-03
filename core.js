// helpers shared by data files
var LESSONS=[],UNITS=[],FORMULAS=[],EXERCISES=[],SOURCES=[],UNITQ={};
function mc(q,o,a,e){return {t:'mc',q:q,o:o,a:a,e:e||''}}
function tf(q,a,e){return {t:'tf',q:q,a:a,e:e||''}}
function fill(q,a,e){return {t:'fill',q:q,a:a,e:e||''}}
function calc(q,a,u,e,tol){return {t:'calc',q:q,a:a,u:u||'',e:e||'',tol:tol||0.02}}
function L(o){LESSONS.push(o)}
UNITS=[
{id:1,t:'مدخل إلى الميكانيكا الحيوية',en:'Introduction to Biomechanics'},
{id:2,t:'أساسيات الحركة',en:'Fundamentals of Motion'},
{id:3,t:'المفاهيم الميكانيكية',en:'Mechanical Concepts'},
{id:4,t:'قوانين نيوتن',en:"Newton's Laws"},
{id:5,t:'الحركة الدورانية',en:'Rotational Motion'},
{id:6,t:'التشريح الوظيفي للحركة',en:'Functional Anatomy of Movement'},
{id:7,t:'تحليل المشي والجري',en:'Gait and Running Analysis'},
{id:8,t:'ميكانيكا الأداء في كرة القدم',en:'Football Performance Mechanics'},
{id:9,t:'ميكانيكا القفز والهبوط',en:'Jumping and Landing Mechanics'},
{id:10,t:'الميكانيكا الحيوية والإصابات',en:'Biomechanics and Injuries'},
{id:11,t:'أدوات تحليل الحركة',en:'Motion Analysis Tools'},
{id:12,t:'القياسات والاختبارات',en:'Measurements and Tests'},
{id:13,t:'الميكانيكا الحيوية في التأهيل',en:'Biomechanics in Rehabilitation'}
];

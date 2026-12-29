// Private preview only until creative rights, dates and platform approval are confirmed.
// A theme can sponsor an activity, never a user's endorsement. No outbound link.
export type Campaign={id:string;partner:string;title:string;recipeId:string;startsAt:string;endsAt:string}
export const campaign:Campaign|null=null
export function activeTheme(c:Campaign|null=campaign,now=Date.now()){
 return c && Date.parse(c.startsAt)<=now && now<Date.parse(c.endsAt) ? c : null
}

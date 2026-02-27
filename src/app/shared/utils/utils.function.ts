import { ActivatedRoute } from '@angular/router';

export function deepestChild(route: ActivatedRoute): ActivatedRoute {
  let r: ActivatedRoute = route;
  while (r.firstChild) {
    r = r.firstChild;
  }
  return r;
}

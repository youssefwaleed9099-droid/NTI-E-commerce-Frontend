import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../../environment/env';
import { IResponse } from '../../models/response.model';
import { IContact } from '../../models/contact.model';

@Service()
export class ContactService {
  private _http = inject(HttpClient);
  private _apiURL = env.apiURL + 'contact';

  getAllContact() {
    return this._http.get<IResponse<IContact[]>>(this._apiURL);
  }

  addContact(contact: IContact) {
    return this._http.post(this._apiURL, contact);
  }

// في contact-service.ts
updateContact(id: string, data: { status?: string, isSeen?: boolean }) {
    return this._http.put<IResponse<IContact>>(`${this._apiURL}/${id}`, data);
}

  deleteContact(id: string) {
    return this._http.delete(`${this._apiURL}/${id}`);
  }
}

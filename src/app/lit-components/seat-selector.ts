import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

export interface Seat {
  type: string;
  price: number;
  booked: any[];
}

@customElement('seat-selector')
export class SeatSelector extends LitElement {
  private _rows = 0;
  private _cols = 0;

  @property({ type: Number })
  get rows() {
    return this._rows;
  }
  set rows(value: number) {
    const oldValue = this._rows;
    this._rows = value;
    this.requestUpdate('rows', oldValue);
  }

  @property({ type: Number })
  get cols() {
    return this._cols;
  }
  set cols(value: number) {
    const oldValue = this._cols;
    this._cols = value;
    this.requestUpdate('cols', oldValue);
  }

  private selectedSeat: Seat[];

  static override styles = css`
    body {
      font-family: 'Poppins', sans-serif;
      background: #fff;
      color: #111;
      margin: 0;
      padding: 0;
    }

    .screen {
      text-align: center;
      background: #eee;
      padding: 16px 0;
      margin: 20px auto;
      width: 100%;
      font-weight: bold;
      color: #333;
    }

    .seat-section {
      padding: 10px 20px;
    }

    .seat-section h4 {
      text-align: center;
      font-size: 14px;
      margin: 10px 0;
      color: #333;
    }

    .seat-grid {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      justify-content: space-around;
    }

    .col {
      flex: 0 0 auto;
    }

    .seats {
      display: grid;
      grid-template-columns: repeat(8, 32px);
      gap: 6px;
    }

    .seat {
      width: 32px;
      height: 32px;
      border: 2px solid #00aaff;
      border-radius: 6px;
      background: transparent;
      color: #00aaff;
      cursor: pointer;
      transition: 0.2s;
      display: inline-flex;
      justify-content: center;
      align-items: center;
    }

    .seat:hover {
      background: #e6f7ff;
    }

    .seat.selected {
      background: #00aaff;
      border-color: #00aaff;
      color: white;
    }

    .seat.reserved {
      background: #ccc;
      border-color: #bbb;
      cursor: not-allowed;
    }

    .footer {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 14px 20px;
      background: #fff;
      border-top: 1px solid #ddd;
    }

    .total {
      font-size: 14px;
      color: #333;
    }

    .continue-btn {
      background: #00aaff;
      color: #fff;
      border: none;
      border-radius: 6px;
      padding: 10px 20px;
      font-size: 15px;
      cursor: pointer;
    }

    .continue-btn:hover {
      background: #008dd1;
    }
  `;

  constructor() {
    super();
    this.selectedSeat = [
      { type: 'SILVER', price: 150, booked: [] },
      { type: 'GOLD', price: 250, booked: [] },
      { type: 'DIMOND', price: 350, booked: [] },
    ];
  }

  selectSeat(type: string, rowIndex: number, seatNo: number): void {
    const selectedScreenIndex = this.selectedSeat.findIndex(
      (seat) => seat.type === type
    );
    if (selectedScreenIndex === -1) return;
    const id = rowIndex + '-' + seatNo;
    if (this.selectedSeat[selectedScreenIndex].booked.includes(id)) return;
    this.selectedSeat[selectedScreenIndex].booked.push(id);
    this.requestUpdate();
  }

  override render() {
    const newCols = this._cols / 2;
    return html`
      <div class="screen">
        ${this.selectedSeat.map(
          (screen) => html`
            <div class="seat-section">
              <h4>${screen.type} ₹${screen.price}</h4>
              <div class="seat-grid">
                ${Array.from(
                  { length: this._rows },
                  (_, rowIndex) => html`
                    <div class="row">
                      <div class="col">
                        ${Array.from({ length: newCols }, (_, colIndex) => {
                          return html`
                            <div
                              class="seat ${screen.booked.includes(
                                rowIndex + '-' + (colIndex + 1)
                              )
                                ? 'selected'
                                : ''}"
                              @click=${() =>
                                this.selectSeat(
                                  screen.type,
                                  rowIndex,
                                  colIndex + 1
                                )}
                            >
                              ${colIndex + 1}
                            </div>
                          `;
                        })}
                      </div>

                      <div class="col">
                        ${Array.from(
                          { length: newCols },
                          (_, colIndex) => html`
                            <div
                              class="seat ${screen.booked.includes(
                                rowIndex + '-' + (colIndex + newCols + 1)
                              )
                                ? 'selected'
                                : ''}"
                              @click=${() =>
                                this.selectSeat(
                                  screen.type,
                                  rowIndex,
                                  colIndex + newCols + 1
                                )}
                            >
                              ${colIndex + newCols + 1}
                            </div>
                          `
                        )}
                      </div>
                    </div>
                  `
                )}
              </div>
            </div>
          `
        )}
      </div>

      <footer class="footer">
        <div class="total">
          Total Seats Selected:
          ${this.selectedSeat
            .map((seat) => seat.booked.length)
            .reduce((a, b) => a + b, 0)}
        </div>
        <button class="continue-btn">Book</button>
      </footer>
    `;
  }
}

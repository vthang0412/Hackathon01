class Audience {
    private static currentId: number = 1
    public id: number;
    public name: string;
    public email: string;
    public phone: string;
    constructor(id: number, name: string, email: string, phone: string) {
        this.id = Audience.currentId++;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    getDetails(): void {
        console.log(`Id:${this.id}\n`);
        console.log(`Name:${this.name}`);
        console.log(`Email:${this.email}`);
        console.log(`Phone:${this.phone}`);
    }
}
abstract class Movie {
    private static currentId: number = 1;
    private isShowing: boolean;
    constructor(public id: number, public title: string, public genre: string, public ticketPrice: number) {
        this.id = Movie.currentId++;
        this.title = title;
        this.genre = genre;
        this.ticketPrice = ticketPrice;
        this.isShowing = false;
    }
    startShow(isShowing: boolean) {
        if (isShowing === true) {
            console.log("bat dau chieu");
            return;
        }
    }
    stopShow(isShowing: boolean) {
        if (isShowing === false) {
            console.log("Ngung chieu");
            return;
        }
    }
    abstract calculateTicketCost(quantity: number): number;
    abstract getSpecialOffers(): string[];
    abstract getMovieInfo(): string;
    getId(): number {
        return this.id;
    }
    getName(): string {
        return this.title;
    }
    getGenre(): string {
        return this.genre;
    }
    getTicket(): number {
        return this.ticketPrice;
    }
}
class ActionMovie extends Movie {

    constructor(public id: number, public name: string, public genre: string, public ticketPrice: number, private action: number) {
        super(id, name, genre, ticketPrice);
        this.action = action;
    }
    getSpecialOffers(): string[] {
        return ["Tặng poster"];
    }
    getMovieInfo(): string {
        return "Phim hành động gay cấn, kỹ xảo hoành tráng";
    }
}

class ComedyMovie extends Movie {

    constructor(public id: number, public name: string, public genre: string, public ticketPrice: number, private action: number) {
        super(id, name, genre, ticketPrice);
        this.action = action;
    }
    getProductInfo(): string {
        return `: ${this.getName()} - The loai: ${this.getGenre()} - Gia: ${this.getTicket()} - Trang thai: ${this.action}`;
    }
    getSpecialOffers(): string[] {
        return ["Giảm 10% cho nhóm trên 4 người"];
    }
    getMovieInfo(): string {
        return "Phim hài nhẹ nhàng, vui nhộn";
    }
}
class AnimationMovie extends Movie {
    private action: number;
    constructor(public id: number, public name: string, public genre: string, public ticketPrice: number, private action: number) {
        super(id, name, genre, ticketPrice);
        this.action = action;
    }
    getProductInfo(): string {
        return ` ${this.getName()} - The loai: ${this.getGenre()} - Gia: ${this.getTicket()} - Trang thai: ${this.action}`;
    }
    getSpecialOffers(): string[] {
        return ["Giảm giá cho trẻ em dưới 12 tuổi"];
    }
    getMovieInfo(): string {
        return "Phim hoạt hình với hình ảnh sống động";
    }
}
class TicketBooking {
    private static currentOrderId: number = 1;
    public bookingId: number;
    public audience: string;
    public movie: string;
    public quantity: number;
    public totalAmount: number = 0;
    constructor(audience: string, movie: string, quantity: number) {
        this.bookingId = TicketBooking.currentOrderId++;
        this.audience = audience;
        this.movie = movie;
        this.quantity = quantity;
        this.totalAmount = this.totalAmount;
    }
    getDetails(): void {
        console.log(`Audience #${this.audience}`);
        console.log(`Movie: ${this.movie}`);
        console.log(`Quantity: ${this.quantity}`);
        console.log(`Tổng gia ve: ${this.totalAmount}`);
    }

}
class Cinema {
    public movies: Movie[] = [];
    public audiences: Audience[] = [];
    public bookings: TicketBooking[] = [];
    addMovie(movie: Movie): void {
        this.movies.push(movie);
    }
    addAudience(id: number, name: string, email: string, phone: string) {
        const audience = new Audience(id, name, email, phone);
        this.audiences.push(audience);
    }
    bookTickets(audienceId: number, movieId: number, quantity: number): {

    }
    cancelMovie(movieId: number): void {

    }
}

let choice;
do {

    choice = Number(prompt("Chọn chức năng:"));

    switch (choice) {
    }
} while (choice !== 0);

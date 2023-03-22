import {
  type IAuthenticationController,
  type IWordListRepository,
} from "@/infrastructure";

export class WordListWordLister {
  constructor(
    private readonly authenticationController: IAuthenticationController,
    private readonly wordListRepository: IWordListRepository
  ) {}

  public async *list(id: string): AsyncIterable<string[]> {
    const signedIn = await this.authenticationController.isSignedIn();

    if (!signedIn) {
      throw new Error("User is not signed in");
    }

    for await (const words of this.wordListRepository.listWords(id)) {
      yield words;
    }
  }
}

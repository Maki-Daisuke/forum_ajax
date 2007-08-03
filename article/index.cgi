#!C:/Perl/bin/perl


use utf8;
use Forum;
use CGI qw/:standard/;
use JSON qw/objToJson/;
use DateTime::Format::Mail;
use Encode qw/decode_utf8/;


sub obj2hash {
    my $self = shift;
    {
        id         => $self->id,
        name       => decode_utf8($self->name),
        mail       => decode_utf8($self->mail),
        subject    => decode_utf8($self->subject),
        date       => DateTime::Format::Mail->format_datetime($self->date),
        body       => decode_utf8($self->body),
        children   => [ map $_->id, $self->children ],
        references => [ map $_->id, $self->refer_to ],
        confirm    => $self->confirm,
        memo       => $self->memo,
        opinion    => $self->opinion,
        progress   => $self->progress,
        question   => $self->question,
    };
}


my $id = CGI->new->param("id");

my @articles = $id ne "" ?
    Forum::Article->retrieve_from_sql(qq{
        id IN (@{[ join ", ", map $_+0, split /,/, $id ]})
    })
  : Forum::Article->retrieve_roots;

print header('text/plain; charset=UTF-8'),
      objToJson([ map { obj2hash $_ } @articles ], {pretty => 1});


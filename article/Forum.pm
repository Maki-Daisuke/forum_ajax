package Forum;

use strict;
use Class::DBI::Pg;
use DateTime::Format::Pg;

use base qw/Class::DBI::Pg/;
__PACKAGE__->set_db(Main => 'dbi:Pg:database=forum;host=second-xp;port=5432', 'forum', 'forum');



package Forum::Article;

use base qw/Forum/;
__PACKAGE__->set_up_table('article');
__PACKAGE__->has_a(date => "DateTime",
    inflate => sub { DateTime::Format::Pg->parse_timestamptz(shift) },
    deflate => sub { DateTime::Format::Pg->format_timestamptz(shift) }
);

sub retrieve_roots {
    shift->retrieve_from_sql(q{
        parent IS NULL
    });
}

sub children {
    my $self = shift;
    __PACKAGE__->search(parent => $self->id);
}

sub refer_to {
    my $self = shift;
    map { $_->referent } Forum::Reference->search(referrer => $self->id);
}

sub refered_from {
    my $self = shift;
    map { $_->referrer } Forum::Reference->search(referent => $self->id);
}



package Forum::Reference;
use base qw/Forum/;

__PACKAGE__->set_up_table('reference');
__PACKAGE__->has_a(referrer => "Forum::Article");
__PACKAGE__->has_a(referent => "Forum::Article");


1;
